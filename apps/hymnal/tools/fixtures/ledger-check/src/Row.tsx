import * as Atom from 'effect/reactivity/Atom';
import { useState } from 'react';
import { AccessibilityInfo, Pressable, Text } from 'react-native';
import { useSharedValue, withTiming } from 'react-native-reanimated';

const setting = (key: string) => key;

export const kept = setting('row.open');

export const shown = Atom.make(false);

export const rowTimes = { slide: 200 } as const;

export const reducedNow = () => AccessibilityInfo.isReduceMotionEnabled();

export function Row() {
  const [open, setOpen] = useState(false);
  const lift = useSharedValue(0);
  return (
    <Pressable
      role="button"
      aria-expanded={open}
      onPress={() => {
        setOpen(!open);
        lift.value = withTiming(1, { duration: 120 });
      }}
    >
      <Text>Open the row</Text>
    </Pressable>
  );
}

export const onRow = (target: { closest: (selector: string) => boolean }) =>
  !target.closest('[role="button"]');
