import type { ReactNode } from 'react';

import { WAYS } from '../state/ways';
import { Back } from '../ui/Back';
import { Page } from '../ui/Page';

/** What the root gives a list's page: the list's id, the home shown in its place once the list is gone, and its ways on. */
export interface ListProps {
  readonly id: string;
  readonly home: ReactNode;
  readonly onField: () => void;
  readonly onToday: () => void;
}

/** A list's page, a place for hs-list: its way back and no more. */
export function List({ onField }: ListProps) {
  return <Page title="List" way={<Back {...WAYS.list} onPress={onField} />} />;
}
