/** The typeface a reader chose for the running text, kept in his browser and nowhere else. */
import { Effect, Option, Schema, SchemaTransformation } from 'effect';
import * as KeyValueStore from 'effect/persistence/KeyValueStore';
import * as Atom from 'effect/reactivity/Atom';

const Face = Schema.Literals(['atkinson', 'literata', 'open-sans']);
export type Face = typeof Face.Type;

/** The faces to choose from: `family` is the name `styles.css` declares each by. */
export const FACES: Readonly<
  Record<Face, { readonly name: string; readonly family: string; readonly files: string }>
> = {
  atkinson: {
    name: 'Atkinson',
    family: 'Atkinson Hyperlegible Next',
    files: 'atkinson-next',
  },
  literata: { name: 'Literata', family: 'Literata', files: 'literata' },
  'open-sans': { name: 'Open Sans', family: 'Open Sans', files: 'open-sans' },
};

export const DEFAULT_FACE: Face = 'atkinson';

export const isFace = Schema.is(Face);

/** A face as the browser keeps it: what is no face of ours reads as the default. */
export const KeptFace = Schema.Json.pipe(
  Schema.decodeTo(
    Face,
    SchemaTransformation.transform({
      decode: (kept: Schema.Json): Face =>
        Option.getOrElse(Option.liftPredicate(kept, isFace), () => DEFAULT_FACE),
      encode: (face: Face): Schema.Json => face,
    }),
  ),
);

const KEY = 'face';
const faces = KeyValueStore.KeyValueStore.pipe(
  Effect.map((store) => KeyValueStore.toSchemaStore(store, KeptFace)),
);
const kept = KeyValueStore.layerStorage(() => window.localStorage);

/** The face he chose, read at once so that the first page drawn is set in it; the default where a browser keeps nothing. */
export const chosenFace = (): Face =>
  faces.pipe(
    Effect.flatMap((store) => store.get(KEY)),
    Effect.provide(kept),
    Effect.catchCause(() => Effect.succeedNone),
    Effect.map(Option.getOrElse(() => DEFAULT_FACE)),
    Effect.runSync,
  );

const keepFace = (face: Face) =>
  faces.pipe(
    Effect.flatMap((store) => store.set(KEY, face)),
    Effect.provide(kept),
    Effect.ignoreCause,
    Effect.runSync,
  );

/** The face of the page, kept with each choice. */
export const faceAtom = Atom.writable<Face, Face>(
  () => chosenFace(),
  (ctx, face) => {
    keepFace(face);
    ctx.setSelf(face);
  },
).pipe(Atom.keepAlive);

/** Headings are set in it whatever the face. */
const HEADINGS = `620 1em "${FACES.literata.family}"`;

/**
 * Sets the page in `face` once its letters are here, so that no line is drawn in another face and
 * set again. Letters that are long in coming are not waited for.
 */
export const setFace = (face: Face) => {
  const { family } = FACES[face];
  const letters = [HEADINGS, `1em "${family}"`, `italic 1em "${family}"`];
  return Effect.forEach(letters, (each) => Effect.promise(() => document.fonts.load(each)), {
    concurrency: 3,
  }).pipe(
    Effect.timeoutOption('1 second'),
    Effect.ignoreCause,
    Effect.andThen(
      Effect.sync(() => {
        document.documentElement.dataset['face'] = face;
      }),
    ),
  );
};
