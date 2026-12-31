/** The two knots of the braid, each by the event it stands for: where the pioneers bring heaven, the church and the world to one point. */
export const KNOTS = [
  { event: 'close-of-probation', name: 'Probation closes' },
  { event: 'second-advent', name: 'The coming of Christ' },
] as const;

/** The four strands from the top down, each a line of the data. */
export const STRANDS = [
  { line: 'heaven', name: 'In heaven' },
  { line: 'church', name: 'Among God’s people' },
  { line: 'world', name: 'In the world' },
  { line: 'satan', name: 'Satan’s working' },
] as const;

/** The name an event goes by on its box, where its title is too long for one. */
const SHORT = new Map([
  ['investigative-judgment', 'The investigative judgment'],
  ['sunday-law', 'The Sunday law and the mark'],
  ['sealing', 'The sealing'],
  ['shaking', 'The shaking'],
  ['king-of-the-north', 'The king of the north plants his palace'],
  ['time-of-trouble', 'The time of trouble'],
  ['death-decree', 'The death decree'],
  ['jacobs-trouble', 'Jacob’s trouble'],
  ['sixth-plague', 'The sixth plague: Armageddon'],
  ['voice-of-god', 'The voice of God'],
  ['first-resurrection', 'The first resurrection'],
  ['earth-desolate', 'The earth left desolate'],
  ['millennial-judgment', 'The saints judge the wicked'],
  ['last-assault', 'The last assault on the city'],
  ['fire-destroys-wicked', 'Fire destroys the wicked'],
]);

/** What an event's box calls it: its short name, else its title. */
export const boxName = (event: { readonly id: string; readonly title: string }): string =>
  SHORT.get(event.id) ?? event.title;

/** A box's name inside a sentence, its article small. */
export const midSentence = (name: string): string => name.replace(/^The /, 'the ');
