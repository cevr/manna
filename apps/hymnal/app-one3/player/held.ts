import { Option } from 'effect';

/** The state a reader of the player reads: the provided player's, or \`idle\` with none provided. */
export const stateOf = <A>(player: Option.Option<{ readonly state: A }>, idle: A): A =>
  Option.match(player, {
    onNone: () => idle,
    onSome: ({ state }) => state,
  });
