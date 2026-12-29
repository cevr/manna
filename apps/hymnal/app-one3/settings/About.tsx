/**
 * Settings → About, as v2's (`src/about.tsx`): who made the sounds the
 * recordings are played on, as their licences ask (`RECORDING_CREDITS`),
 * a licence with an address a link that opens it; the notice the Gemma
 * Terms of Use ask of the meaning table (`GEMMA_NOTICE`), its two links
 * opening their addresses; and the Terms themselves behind a button named
 * by its title that shows them in place and hides them again, telling
 * whether they are shown (`aria-expanded`), closed at first.
 */

import { RECORDING_CREDITS, type CreditLine } from '@manna/hymnal/recordings';
import { Option } from 'effect';
import { One } from 'one';
import { useState } from 'react';

import { gemmaTerms } from '../../assets/meaning/gemma-terms.js';
import { CREDIT_END, creditHead } from '~/credit';
import { GEMMA_NOTICE } from '~/gemma-notice';

import { PressArea } from '../ui/Press';
import { Heading } from './Choices';

function Out({ url, children }: { readonly url: string; readonly children: string }) {
  return (
    <span role="link" className="settings-link" onClick={() => void One.Linking.open(url)}>
      {children}
      <PressArea look="none" />
    </span>
  );
}

function Credit({ line }: { readonly line: CreditLine }) {
  return (
    <p className="settings-credit">
      {creditHead(line)}
      {Option.match(Option.fromUndefinedOr(line.licenceUrl), {
        onNone: () => line.licence,
        onSome: (url) => <Out url={url}>{line.licence}</Out>,
      })}
      {CREDIT_END}
    </p>
  );
}

function GemmaNotice() {
  return (
    <p className="settings-credit">
      {GEMMA_NOTICE.lead}
      <Out url={GEMMA_NOTICE.termsUrl}>{GEMMA_NOTICE.terms}</Out>
      {GEMMA_NOTICE.between}
      <Out url={GEMMA_NOTICE.policyUrl}>{GEMMA_NOTICE.policy}</Out>
      {GEMMA_NOTICE.end}
    </p>
  );
}

function GemmaTerms() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        data-testid="gemma-terms"
        aria-label={GEMMA_NOTICE.termsButton}
        aria-expanded={open}
        onClick={() => setOpen((was) => !was)}
        className="settings-terms-button"
      >
        <span>{GEMMA_NOTICE.termsButton}</span>
        <PressArea look="fade" />
      </button>
      {open && (
        <p data-testid="gemma-terms-text" className="settings-terms">
          {gemmaTerms}
        </p>
      )}
    </>
  );
}

export function About() {
  return (
    <>
      <Heading top={16}>About</Heading>
      <div className="settings-about">
        <p className="settings-credit">{RECORDING_CREDITS.lead}</p>
        {RECORDING_CREDITS.lines.map((line) => (
          <Credit key={line.part} line={line} />
        ))}
        <GemmaNotice />
        <GemmaTerms />
      </div>
    </>
  );
}
