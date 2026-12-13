import { UIAccessibility } from 'one/ios/UIKit';

/** Says `words` to VoiceOver at once, as v2's `AccessibilityInfo.announceForAccessibility`: iOS has no live region. */
export const announce = (words: string): void => {
  void UIAccessibility.post('announcement', words);
};
