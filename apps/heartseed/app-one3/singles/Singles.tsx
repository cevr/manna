import type { SinglePlant } from '~/home';
import type { Range } from '~/passages';

import { Row } from '../ui/Row';

/** What home gives its single verses: the verses, a tap's way to start one, the remove of one the reader planted alone, and the word home waits on while a remove is pending. */
export interface SinglesProps {
  readonly singles: ReadonlyArray<SinglePlant>;
  readonly onPlant: (reference: string) => void;
  readonly onUproot: (range: Range) => Promise<string>;
  readonly onPending: (pending: boolean) => void;
}

/** The single verses under home's lists, a place for hs-list: a bare row for each, whose tap starts it. */
export function Singles({ singles, onPlant }: SinglesProps) {
  return singles.map((plant) => (
    <Row key={plant.reference} label={plant.label} onPress={() => onPlant(plant.reference)} />
  ));
}
