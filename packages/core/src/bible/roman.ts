/** The Roman numerals older books print chapters in. */

const ROMAN_DIGITS: ReadonlyMap<string, number> = new Map([
  ['i', 1],
  ['v', 5],
  ['x', 10],
  ['l', 50],
  ['c', 100],
]);

/** A lower-case Roman numeral's value ("viii" 8, "xiv" 14). */
export const romanValue = (roman: string): number => {
  const digits = [...roman].map((char) => ROMAN_DIGITS.get(char) ?? 0);
  return digits.reduce((total, digit, index) => {
    if (digit < (digits[index + 1] ?? 0)) return total - digit;
    return total + digit;
  }, 0);
};
