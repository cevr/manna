/**
 * The key button's VoiceOver actions (`~/player/keyactions`) round it: on
 * the web none (react-native-web gives v2's none either), so the button
 * stands as it is. The iPhone's is `actions.ios.tsx`.
 */

import type { ReactNode } from 'react';

import type { Item } from '~/player/wheel';

export interface KeyActions {
  readonly offered: boolean;
  readonly ear: boolean;
  readonly chords: boolean;
  readonly run: (name: Item) => void;
  readonly children: ReactNode;
}

export const keyActions = ({ children }: KeyActions) => children;
