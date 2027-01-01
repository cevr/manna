import { Fragment, type ReactNode } from 'react';

import type { Furrow, FurrowPlant } from '~/home';

import { Press } from '../ui/Press';
import type { Taking } from '../ui/touch';
import { styles } from './styles';

/** What every list of home takes: whether its buttons take a press, and where a plant's tap and a list's lead. */
export interface FurrowWays {
  readonly taking: Taking;
  readonly onPlant: (reference: string) => void;
  readonly onOpen: (id: string) => void;
}

/** One plant: a button named by its reference, its stage and whether it is ready today, over its dot, gold when ready, and its dash, ink once planted, with no text. */
function Plot({
  plant,
  taking,
  onPlant,
}: { readonly plant: FurrowPlant } & Pick<FurrowWays, 'taking' | 'onPlant'>) {
  const ground = (plant.stage === 'not planted' && styles.bare) || styles.sown;
  return (
    <Press
      label={plant.label}
      look="hearing"
      taking={taking}
      style={styles.plot}
      onPress={() => onPlant(plant.reference)}
    >
      <span aria-hidden style={{ ...styles.dot, ...(plant.ready && styles.ready) }} />
      <span aria-hidden style={{ ...styles.dash, ...ground }} />
    </Press>
  );
}

/** One list: its head, a button that opens its page, its plants, and the soil under them. */
function Row({ furrow, taking, onPlant, onOpen }: { readonly furrow: Furrow } & FurrowWays) {
  return (
    <div data-testid="row" style={styles.furrow}>
      <Press
        label={`Open ${furrow.title}`}
        look="hearing"
        taking={taking}
        style={styles.open}
        onPress={() => onOpen(furrow.id)}
      >
        <span style={styles.names}>
          <span style={styles.name}>{furrow.title}</span>
          <span style={styles.caption}>{furrow.caption}</span>
        </span>
        <span aria-hidden style={styles.chevron}>
          ›
        </span>
      </Press>
      <div style={styles.plots}>
        {furrow.plants.map((plant) => (
          <Plot key={plant.reference} plant={plant} taking={taking} onPlant={onPlant} />
        ))}
      </div>
      <div aria-hidden style={styles.soil} />
    </div>
  );
}

/** Home's lists, in order, with `underFirst` directly under the first. */
export function Furrows({
  furrows,
  underFirst,
  ...ways
}: { readonly furrows: ReadonlyArray<Furrow>; readonly underFirst: ReactNode } & FurrowWays) {
  return furrows.map((furrow, index) => (
    <Fragment key={furrow.id}>
      <Row furrow={furrow} {...ways} />
      {index === 0 && underFirst}
    </Fragment>
  ));
}
