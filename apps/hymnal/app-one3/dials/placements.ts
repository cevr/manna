/**
 * The chord placements as One 3 names them, in the shared order
 * (`~/chord-choices`): each kept value, its long name (the Settings list,
 * the dial's value, the sentences under it) and its compact mark on the
 * dial. The value `file` is named for the tune, since a singer knows no
 * file; v2 keeps the shared name.
 */

import type { Placement } from '@manna/hymnal/placement';

import { placements as shared } from '~/chord-choices';

type Name = { readonly label: string; readonly mark: string };

const renamed: Partial<Record<Placement, Name>> = {
  file: { label: 'As the tune plays', mark: 'Tune' },
};

export const placements: ReadonlyArray<Name & { readonly value: Placement }> = shared.map(
  (choice) => ({ ...choice, ...renamed[choice.value] }),
);
