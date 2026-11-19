import { defineScript } from '@manna/film/core';

/** The film's name: its title card and its credits read it here. */
export const TITLE = 'Still on the Bottle';

/** Every brief carries it (CRAFT rule 1). */
const CARDS =
  'No lettering in the picture: the only words on screen are the title, the closing card and a few words written on a thing in the world.';

/** The steward as the new Board tries draw him: one design for every shot. */
const STEWARD =
  'the steward of the feast: an older servant, grey-bearded with a grey-flecked fringe under a plain undyed linen headcloth, an apron of plain sacking tied over a short-sleeved walnut-brown work tunic down to the shins, a woven belt, sandals, each arm in its sleeve to a round hand; calm, kind, a little dry; carrying a clay pitcher of milk or a plate of bread so he reads as one who serves. Never a white robe, never a gold sash, never at the head of the table, never taller than the guests';

/** The guest as the steward's shots draw him: In Its Order's series lead, as his kept sheets have him. */
const GUEST =
  "the guest, the series lead from In Its Order (his kept sheets: curly brown hair, no beard, the festive long cream tunic with the teal mantle over one shoulder and the white sash), holding a baby's bottle";

/**
 * STILL ON THE BOTTLE: a two-hander short of In Its Order (The Path of the
 * Just, episode 01) in the format the owner asked for on 2026-11-19 (q154
 * "Script and animatic", q155 "A steward of the feast", q156 "You as the
 * steward, an AI voice as the guest"): one table, two figures, a cold open
 * mid-argument, three rounds, the turn, a wordless act, a button, the title on
 * black and one closing card. The plan is tmp/research/bennett/treatment.md.
 *
 * Voices (`voice.ts`): `steward`, a parable servant of the feast, read by the
 * owner (staged by the film's staging voice until he records); `guest`, a
 * grown young man still holding his bottle, an AI voice. Christ, the Father
 * and angels speak no line. The steward serves and points to the table; he
 * never speaks for God. His one "I"-free stance: every "you" is the guest.
 *
 * Motifs: the bottle (`cold`) set down (`act`); the cup on the table (`milk`)
 * that stays (`button`); the stones laid one on another (`teeth`) that the
 * sums are built of (`dish`); the one light (`turn`) over the set place
 * (`act`).
 *
 * Tent poles: the feast courtyard by day (cold to dish), the cross's gold
 * light over the stones (turn), the set place at dusk in lamplight (act,
 * button).
 *
 * Pictures reuse In Its Order's kept Board panels by import (`scenes/`), named
 * here by their panel id (`in-its-order cold.letter`). The steward has no kept
 * panel: his four shots are new Board tries of this film, named by their marks
 * in backticks, for the owner to keep or drop.
 *
 * ## Cast
 *
 * | Figure | Member | Beats | Angles and poses |
 * | --- | --- | --- | --- |
 * | The guest, a grown young man with the bottle | `lead-feast` (library) | cold, question, milk, teeth, dish, turn, act | as his kept sheets: seated at the table, the bottle raised; tasting |
 * | The steward, an older servant of the feast (new, this film's own; the owner's call) | none yet | question, milk, teeth, dish, turn, button | standing at the table with a pitcher; close; over the guest's shoulder; setting down bread |
 * | Christ, the host, at the head of the table (no line) | `christ` (library) | act | in the kept `name` panels' background only |
 * | The guests at the feast | crowd | cold | as the kept panels draw them |
 *
 * Settings and props: the wedding-feast courtyard (In Its Order's, film); the
 * cup of milk and the bread; the bottle; the stones and the sums (In Its
 * Order's IDEA panels); a place card at the set place.
 */
export const script = defineScript([
  {
    id: 'cold',
    say: '{@guest}{bottle}Excuse me. {/} {fill}Could somebody fill my {*}bottle? {/} {warm}With milk, please. {/} Warm, if you have it. {/} {stare}Why is everyone looking at me?',
    cite: ['Hebrews 5:12'],
    cast: ['lead-feast'],
    picture: `STORY: In Its Order's feast courtyard by day. in-its-order cold.letter: the guest at the long table holds up his baby's bottle, the guests either side turn and stare; on bottle the camera is close on him, on fill it pulls back to the stares, on warm it pushes in on his hopeful face. ${CARDS}`,
  },
  {
    id: 'question',
    say: '{@steward}{ask}How long have you been coming to this table? {/} {@guest}{years}Years. {/} Since I was small. {/} Same seat, same cup. {/} {look}And I know that look. {/} {good}But milk is {*}good. {/} {plain}It is the plain word of God, {/} nothing mixed in. {/} {wrong}So what is wrong with {*}milk?',
    cite: ['1 Peter 2:2', 'E. J. Waggoner, The Present Truth, August 17, 1893, 315'],
    cast: ['lead-feast'],
    picture: `STORY, shot and reverse shot across the table, the guest screen-left, the steward screen-right for the whole film. On \`ask\` a new panel: a medium shot of ${STEWARD}, standing at the long feast table in the courtyard by day, lanterns strung overhead, a clay pitcher in his hands, looking screen-left at someone across the table; nobody else near him. On years in-its-order cold.letter, close on the guest; on good in-its-order cold.what, the cup of milk beside the bread; on wrong back to the guest, close. ${CARDS}`,
  },
  {
    id: 'milk',
    say: "{@steward}{nothing}Nothing. {/} {began}Every guest at this table began with a cup. {/} {shame}Nobody here is ashamed of one. {/} {read}Read what is written on yours. {/} {@guest}{rim}“As newborn babes, desire the sincere milk of the word, that ye may grow thereby.” {/} {right}There. {/} The milk of the word. {/} So I'm {*}right. {/} {@steward}{are}You are. {/} {end}Right to the end of it. {/} {@guest}{grow}Grow. {/} {@steward}{past}That is the word people drink right past.",
    cite: ['1 Peter 2:2', 'E. J. Waggoner, The Medical Missionary, September 1904, 286'],
    cast: ['lead-feast'],
    picture: `STORY with one IDEA insert. On nothing the steward's medium from \`question\`. On began in-its-order milk.shame, the row of every height each drinking from a cup. On read in-its-order cold.what, a slow push into the cup: its words, desire the sincere milk of the word, written round it in brown glaze, the one quotation shown, an object in the world. On right in-its-order cold.letter, the guest, pleased. On are the steward's medium again, dry. On grow the guest, close, the word landing. ${CARDS}`,
  },
  {
    id: 'teeth',
    say: '{@steward}{ask}Can I ask you something? {/} {teeth}What are those for? {/} {@guest}{smile}My teeth? {/} Smiling, mostly. {/} {@steward}{grows}Milk grows them. {/} {sign}And when teeth come, it is time for solid food. {/} {chew}Chewing is work. {/} Chewing is {*}thinking. {/} {swallow}Someone who only swallows never grows strong. {/} {@guest}{enough}I am strong enough. {/} {@steward}{use}Strength comes by {*}use. {/} {@guest}{twist}Some people chew so hard they twist the whole thing. {/} {@steward}{they}They do. {/} {skip}They skip the first steps and fill the words with their own. {/} {order}That is why this table is served in {*}order. {/} {stone}One plain truth, {/} {next}then the next one laid on it.',
    cite: [
      'E. J. Waggoner, The Medical Missionary, September 1904, 286',
      'Hebrews 5:14',
      '2 Peter 3:16',
      'Ellen G. White, The Great Controversy, 520',
      'Hebrews 6:1',
    ],
    cast: ['lead-feast'],
    picture: `STORY into IDEA. On \`teeth\` a new panel: the reverse over the guest's shoulder, the back of ${GUEST} large and soft at the frame's left edge, and across the table ${STEWARD}, facing us, pointing to his own mouth with a smile; the feast courtyard by day behind him. On smile in-its-order teeth.teeth, the baby's grin and one tooth (a cutaway). On sign in-its-order teeth.use, the signpost toward the loaf; on chew in-its-order teeth.practice, the lead chewing, thinking; on swallow in-its-order bottle.easy, the meal tipped down unchewed. On twist the guest, close. On skip in-its-order rush.skip, the child hopping the stones toward the platter. On order in-its-order stones.foundation, the plain stones on their gold bed; on stone in-its-order stones.christ; on next in-its-order stones.begins, the child on the first stone. ${CARDS}`,
  },
  {
    id: 'dish',
    say: "{@guest}{fine}Fine. {/} {hardest}Then bring me the hardest dish you have. {/} {@steward}{straight}Straight from the bottle? {/} {bread}Let's start you on {*}bread. {/} {@guest}{promised}Bread? {/} I was promised a feast. {/} {@steward}{add}Can you add? {/} {@guest}{course}Of course. {/} {@steward}Multiply? {/} {@guest}{yes}Yes. {/} I'm not a child. {/} {@steward}{sum}The hardest sum anyone ever solved is only those first sums, {*}combined. {/} {same}Solid food is the same. {/} {leaves}It leaves out nothing that was in the milk. {/} {more}It has all of it, {/} and {*}more. {/} {@guest}{keep}So I keep the milk. {/} {@steward}{never}You never lose it. {/} {alone}You just stop living on it {*}alone.",
    cite: [
      'E. J. Waggoner, The Present Truth, January 31, 1895, 65',
      'E. J. Waggoner, The Medical Missionary, September 1904, 286',
    ],
    cast: ['lead-feast'],
    picture: `STORY into IDEA. On fine the guest, close, chin up. On \`bread\` a new panel: a two-shot across the table by day, ${STEWARD} setting a plate with one plain round loaf down in front of ${GUEST}, who looks at it, unimpressed; the bottle still in his other hand. On add in-its-order math.adds, the child at the slate; on yes the guest, close. On sum the slate, pushed in; on same in-its-order math.meat, the plate; on leaves in-its-order math.more, the cup of milk set on the plate beside the bread; on more the dishes round it, pushed in. ${CARDS}`,
  },
  {
    id: 'turn',
    say: "{@guest}{real}You want the real reason? {//} {boy}I was a boy. {/} {cup}Somebody held a cup like this out to me, {/} and it was the first time I knew the Lord was good. {/} {afraid}And I'm afraid that if I move on, {/} I'll leave that {*}behind. {/} {@steward}{wont}You won't. {/} {lord}It is the same Lord in every dish on this table. {/} {only}Only {*}more of him. {/} {taken}Nothing you tasted there is taken away. {/} {light}And every dish here is served in one light, {/} {cross}the light of his {*}cross.",
    cite: [
      'E. J. Waggoner, The Medical Missionary, September 1904, 286',
      'Ellen G. White, Gospel Workers, 315',
    ],
    cast: ['lead-feast'],
    picture: `STORY, the cutting slows: one shot to a sentence. On real the guest, close, the camera creeping in. On cup in-its-order cold.what, the cup, slowly. On afraid the guest again. On \`wont\` a new panel: close on ${STEWARD}, warm and level, his face filling a third of the frame and more, lamplight beginning on one cheek. On light in-its-order priest.light, the gold cross's rings of light over the stones; on cross pushed in on the cross. ${CARDS}`,
  },
  {
    id: 'act',
    lead: 0.6,
    min: 14,
    cast: ['lead-feast', 'christ'],
    picture: `STORY, wordless. in-its-order name.sets: the guest sets his bottle down on the table (Christ the host in the far background, as the kept panel has Him; no line under Him). Then in-its-order cold.what: the place set for him all along, the cup of milk still beside the bread, and a small paper place card propped against the cup, written O taste and see that the LORD is good. Then in-its-order name.taste: he tastes the bread. ${CARDS}`,
  },
  {
    id: 'button',
    say: '{@steward}{stays}The cup stays, by the way. {/} {always}It always {*}does.',
    cast: [],
    picture: `STORY: in-its-order last.every, the feast courtyard at dusk, the lanterns low, the cup alone on the long table; on always in-its-order last.none, the bread beside it and the empty bench. ${CARDS}`,
  },
  {
    id: 'title',
    lead: 0.3,
    min: 3.6,
    picture: `The title on black: STILL ON THE BOTTLE in gold serif small caps, centred, nothing else.`,
  },
  {
    id: 'thesis',
    say: '{@steward}{grow}“{*}Grow in grace, and in the knowledge of our Lord and Saviour Jesus Christ.”',
    lead: 0.4,
    tail: 1.6,
    cite: ['2 Peter 3:18'],
    picture: `The one closing card: the verse as the steward says it, word by word, "Grow" large in gold on the card's dark ground.`,
  },
]);

/** A beat of the film, by its id. */
export type BeatId = (typeof script)[number]['id'];
