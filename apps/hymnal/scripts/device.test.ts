/* oxlint-disable effect/noNodeBuiltinImport -- the test reads app-one3's config from disk, synchronously, as parts.test.ts does. */

import { describe, expect, it } from 'bun:test';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { Option } from 'effect';

import {
  APP_NAME,
  BUNDLE_ID,
  type Devices,
  fits,
  phoneOf,
  releaseArgs,
  sideBySideEnv,
  teamOf,
} from './device.ts';

const device = (udid: string, deviceType: string, reality: string, pairingState: string) => ({
  hardwareProperties: { udid, deviceType, reality },
  connectionProperties: { pairingState },
});
const listed = (...devices: Devices['result']['devices']): Devices => ({ result: { devices } });

describe('the phone build', () => {
  it('passes its own name and bundle id, beside the v2 hymnal, where every other build is Hymnal', () => {
    const config = readFileSync(join(import.meta.dir, '../app-one3/one.config.ts'), 'utf8');
    expect(config).toContain("process.env['HYMNAL_APP_NAME'] ?? 'Hymnal'");
    expect(config).toContain("process.env['HYMNAL_BUNDLE_ID'] ?? ");
    expect(config).toContain('app: { name, ');
    expect(config).toContain('ios: { bundleId, ');
    expect(sideBySideEnv).toEqual({ HYMNAL_APP_NAME: 'Hymnal 3', HYMNAL_BUNDLE_ID: BUNDLE_ID });
    expect(APP_NAME).not.toBe('Hymnal');
    expect(BUNDLE_ID).not.toBe('im.cvr.hymnal');
  });

  it('picks the first paired physical iPhone, never a simulator, an iPad or an unpaired phone', () => {
    expect(
      phoneOf(
        listed(
          device('sim', 'iPhone', 'simulated', 'paired'),
          device('pad', 'iPad', 'physical', 'paired'),
          device('stranger', 'iPhone', 'physical', 'unpaired'),
          device('phone', 'iPhone', 'physical', 'paired'),
        ),
      ),
    ).toEqual(Option.some('phone'));
    expect(phoneOf(listed(device('pad', 'iPad', 'physical', 'paired')))).toEqual(Option.none());
  });

  it("reads the team from the certificate subject's OU", () => {
    expect(teamOf('subject=UID=X, CN=Apple Development: A (B), OU=TEAM123, O=A, C=US')).toEqual(
      Option.some('TEAM123'),
    );
    expect(teamOf('subject=CN=nobody')).toEqual(Option.none());
  });

  it('takes a profile of the team, for this id or its wildcard, holding the phone, unexpired', () => {
    const want = { team: 'T', bundleId: BUNDLE_ID, udid: 'phone', now: Date.UTC(2026, 11, 14) };
    const good = { team: 'T', appId: 'T.*', devices: ['phone'], expires: Date.UTC(2027, 0, 1) };
    expect(fits(good, want)).toBe(true);
    expect(fits({ ...good, appId: `T.${BUNDLE_ID}` }, want)).toBe(true);
    expect(fits({ ...good, appId: 'T.im.cvr.hymnal' }, want)).toBe(false);
    expect(fits({ ...good, team: 'U' }, want)).toBe(false);
    expect(fits({ ...good, devices: ['other'] }, want)).toBe(false);
    expect(fits({ ...good, expires: Date.UTC(2026, 11, 1) }, want)).toBe(false);
  });

  it('asks one for a device install of the expected bundle id', () => {
    const args = releaseArgs({
      app: 'a.app',
      out: 'o',
      build: 7,
      team: 'T',
      udid: 'phone',
      profile: 'p',
    });
    expect(args.slice(0, 4)).toEqual(['release', 'ios', '--device-app', 'a.app']);
    expect(args.join(' ')).toContain('--install-device phone --provisioning-profile p');
    expect(args.join(' ')).toContain(`--expected-bundle-id ${BUNDLE_ID}`);
    expect(args.join(' ')).toContain('--build-number 7');
  });
});
