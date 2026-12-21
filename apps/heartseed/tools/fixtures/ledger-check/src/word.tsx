import { Effect } from 'effect';
import { One } from 'one';
import { useRef } from 'react';
import { Pressable, Text } from 'react-native';
import { Voice } from '../native/voice/Voice.swift';

export const CHOICE_KEY = 'heartseed/voice/choice';
const LONG_PRESS = 350;

const nameOf = (on: boolean) => {
  if (on) return 'Her';
  return 'Nothing is due right now.';
};

export const Word = ({ on }: { readonly on: boolean }) => {
  const held = useRef(LONG_PRESS);
  return (
    <Pressable
      role="button"
      hitSlop={10}
      onPress={() => {
        One.Haptics.impact('soft');
        Effect.runFork(
          Effect.delay(
            Effect.sync(() => Voice.stop()),
            held.current,
          ),
        );
      }}
      style={({ pressed }) => pressed && { opacity: 0.8 }}
    >
      <Text>{nameOf(on)}</Text>
    </Pressable>
  );
};
