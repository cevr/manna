const ROMAN_DIGITS: ReadonlyMap<string, number> = new Map([
  ['i', 1],
  ['v', 5],
  ['x', 10],
  ['l', 50],
  ['c', 100],
]);

/** A lower-case Roman numeral's value, 0 when it is not one written the usual way. */
export const romanValue = (printed: string): number => {
  const digits = [...printed].map((char) => ROMAN_DIGITS.get(char) ?? 0);
  if (digits.includes(0)) return 0;
  let total = 0;
  digits.forEach((digit, index) => {
    if (digit < (digits[index + 1] ?? 0)) total -= digit;
    else total += digit;
  });
  return total;
};
