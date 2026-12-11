import { Option } from 'effect';

/** `yes` when `when` holds, else `no`: a style's choice between two values. */
export const pick = <A>(when: boolean, yes: A, no: A): A =>
  Option.getOrElse(
    Option.map(
      Option.liftPredicate(when, (held) => held),
      () => yes,
    ),
    () => no,
  );
