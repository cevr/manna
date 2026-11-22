import { defineScript } from '@manna/film/core';

/** The study's name. */
export const TITLE = 'Cold open: the looks';

export const script = defineScript([
  {
    id: 'court',
    say: 'Imagine standing in a courtroom. {evidence}The evidence is overwhelming. {did}You did it. {judge}And the judge looks at you and says, {righteous}righteous.',
    cite: ['Romans 4:5'],
    picture:
      'The courtroom: a small figure in a stained garment before a tall bench; evidence stacks up beside them on `evidence`; head down on `did`; the judge leans in on `judge`; on `righteous` the gavel falls and the verdict stamps across the bench. Each look draws its own courtroom, its own people, in its own medium.',
  },
  {
    id: 'job',
    say: 'Job asked it: {job}“How should man be just with God?”',
    cite: ['Job 9:2'],
    lead: 0.5,
    tail: 1.4,
    enter: { kind: 'cut' },
    picture:
      'Job 9:2 on its page (I know it is so of a truth: but how should man be just with God?). As "Job asked it" is said, the phrase "how should man be just with God?" is highlighted in reading order; on `job` the highlight floods out to fill the frame and becomes the full-screen card, the words landing as they are spoken, "just" set large in gold. Hard cut out.',
  },
  {
    id: 'grain',
    say: 'Jesus said the kingdom grows like {*}grain. {/} {sow}A man sows seed, {sleeps}and sleeps, and gets up, {knoweth}and it grows, he knows not {*}how. {/} {first}It comes up “first the blade, then the ear, after that the full corn in the ear.” {/} {watch}You cannot watch it happen. {/} {quiet}It is quiet, and it never {*}stops.',
    cite: ['Mark 4:26–28'],
    enter: { kind: 'cut' },
    picture:
      "STORY, In Its Order's `grain` beat from its second sentence to `quiet`, built as a photographed pop-up paper diorama (the papercraft study, xikhar/papercraft): a paper field on a hillside, peach morning, far hills and a low stone wall. On `sow` the sower (linen headcloth with its walnut band, short green-olive mantle over a linen tunic) scatters seed and walks off; on `sleeps` and `knoweth` the sun arcs (day, night, day). On `first` a single blade folds up out of the soil, then the green ear, then the full gold ear, one per phrase, each a paper card rising on its hinge. On `quiet` the camera holds low by the stalk while a snail crosses the wall; the stalk is taller at the end of the hold. No text in the picture.",
  },
]);

/** A beat's id. */
export type BeatId = (typeof script)[number]['id'];
