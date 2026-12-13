/**
 * A hymn page's head line on the iPhone (`AboutLine.tsx` is the web's):
 * SwiftUI's button, so VoiceOver reads it named `About this hymn` with the
 * line as its value, as v2's `aria-valuetext` gives it (One's host views
 * give a button no value). It shows the section and first passage in the
 * muted role with an accent `›` two spaces after its end, so a wrapped
 * line ends in the `›` as v2's nested text does, at the system's text size;
 * dims while pressed, and opens the sheet `About this hymn`. One's text
 * takes one string in one colour, so the line in muted is drawn over the
 * same line with its `›` in accent, laid out alike: only the `›` shows
 * the accent. Drawn again only when its hymn or section change.
 */

import { useRouter } from 'one';
import { iOS } from 'one/ios';
import { memo } from 'react';

import { referencesOf } from '~/hymns/indexes';
import { headLine } from '~/reader/head-line';

import { useRoles } from '../player/roles';
import { useCappedTextSize } from '../ui/textSize';

export const aboutHref = (number: number) => `/about?hymn=${number}` as const;

/** The line grows with the system's text size as v2's footnote does, with no cap. */
const UNCAPPED = 100;

export const AboutLine = memo(function AboutLine({
  number,
  section,
}: {
  readonly number: number;
  readonly section: string;
}) {
  const router = useRouter();
  const roles = useRoles();
  const fontSize = useCappedTextSize(13, UNCAPPED);
  const line = headLine(section, referencesOf(number));
  return (
    <iOS.Button
      testID="hymn-about"
      onPress={() => void router.push(aboutHref(number))}
      swiftStyle={{
        buttonStyle: 'plain',
        accessibilityLabelWithText: 'About this hymn',
        accessibilityValueWithText: line,
      }}
    >
      <iOS.ZStack alignment="topLeading" swiftStyle={{ compositingGroup: true }}>
        <iOS.Text text={line} swiftStyle={{ fontSize, foregroundStyle: roles.muted }} />
        <iOS.Text
          text={`${line}  ›`}
          swiftStyle={{ fontSize, foregroundStyle: roles.accent, blendMode: 'destinationOver' }}
        />
      </iOS.ZStack>
    </iOS.Button>
  );
});
