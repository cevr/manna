export const words = (text: string): readonly string[] => text.toLowerCase().match(/[a-z]+/g) ?? [];

/** The longest run of words a paragraph and a verse share, in order. */
export const sharedRun = (paragraph: string, verse: string): number => {
  const left = words(paragraph);
  const right = words(verse);
  let best = 0;
  let previous = Array.from({ length: right.length + 1 }, () => 0);
  for (const word of left) {
    const current = [0];
    right.forEach((other, index) => {
      let run = 0;
      if (word === other) run = (previous[index] ?? 0) + 1;
      current.push(run);
      best = Math.max(best, run);
    });
    previous = current;
  }
  return best;
};
