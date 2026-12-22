import { Predicate, Schema } from 'effect';

/** The width the repository's formatter breaks a line at. */
const WIDTH = 100;
const word = Schema.encodeSync(Schema.fromJsonString(Schema.Json));
const isFields = (json: Schema.Json): json is Schema.JsonObject => Predicate.isObject(json);
const isList = (json: Schema.Json): json is Schema.JsonArray =>
  Predicate.isObjectOrArray(json) && !isFields(json);
const heldIn = (json: Schema.Json): ReadonlyArray<Schema.Json> => {
  if (isList(json)) return json;
  return [json].filter(isFields).flatMap((fields) => Object.values(fields));
};
/** A list of two or more objects is laid out a line to each, however short. */
const isRows = (json: Schema.Json): boolean =>
  isList(json) &&
  json.length > 1 &&
  json.every((each) => isFields(each) && Object.keys(each).length > 1);
const hasRows = (json: Schema.Json): boolean => isRows(json) || heldIn(json).some(hasRows);

const inOne = (json: Schema.Json): string => {
  if (isList(json)) return `[${json.map(inOne).join(', ')}]`;
  if (!isFields(json)) return word(json);
  return `{ ${Object.entries(json)
    .map(([name, field]) => `${word(name)}: ${inOne(field)}`)
    .join(', ')} }`;
};
/**
 * A JSON value as the repository's formatter lays it out, so a file written anew differs only where it says otherwise.
 * `used` is what stands on its line before it and after it.
 */
export const laidOut = (json: Schema.Json, indent = '', used = 0): string => {
  const line = inOne(json);
  if (
    (!isList(json) && !isFields(json)) ||
    (!hasRows(json) && indent.length + used + line.length <= WIDTH)
  )
    return line;
  const inner = `${indent}  `;
  const comma = (index: number) => Number(index < heldIn(json).length - 1);
  if (isList(json))
    return `[\n${json.map((each, index) => `${inner}${laidOut(each, inner, comma(index))}`).join(',\n')}\n${indent}]`;
  const fields = [json]
    .filter(isFields)
    .flatMap((each) => Object.entries(each))
    .map(([name, field], index) => {
      const key = `${word(name)}: `;
      return `${inner}${key}${laidOut(field, inner, key.length + comma(index))}`;
    });
  return `{\n${fields.join(',\n')}\n${indent}}`;
};
