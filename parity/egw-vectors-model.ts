/** A model of the kind `manna egw vectors` loads, small enough to make at each
 *  run: the same names of inputs and outputs, the same width, no training. A
 *  sentence is the sum of its tokens' rows, and of a row for each of the two
 *  sizes of its batch, so a text that is embedded in another batch than the
 *  original's, or padded to another length, has another vector. */

const WIDTH = 768;
const FLOAT = 1;
const INT64 = 7;

const varint = (value: number): ReadonlyArray<number> => {
  if (value < 128) return [value];
  return [(value % 128) + 128, ...varint(Math.floor(value / 128))];
};

/** The fields of a protocol buffer that ONNX uses: a number, and anything that has
 *  a length. */
const count = (field: number, value: number) =>
  Buffer.from([...varint(field * 8), ...varint(value)]);
const bytes = (field: number, value: Uint8Array | string) => {
  const body = Buffer.from(value);
  return Buffer.concat([Buffer.from([...varint(field * 8 + 2), ...varint(body.length)]), body]);
};
const message = (field: number, ...parts: ReadonlyArray<Uint8Array>) =>
  bytes(field, Buffer.concat(parts));

const node = (
  type: string,
  inputs: ReadonlyArray<string>,
  output: string,
  ...attributes: ReadonlyArray<readonly [string, number]>
) =>
  message(
    1,
    ...inputs.map((name) => bytes(1, name)),
    bytes(2, output),
    bytes(4, type),
    ...attributes.map(([name, value]) => message(5, bytes(1, name), count(3, value), count(20, 2))),
  );

const tensor = (
  name: string,
  type: number,
  dimensions: ReadonlyArray<number>,
  data: Float32Array | BigInt64Array,
) =>
  message(
    5,
    ...dimensions.map((size) => count(1, size)),
    count(2, type),
    bytes(8, name),
    bytes(9, new Uint8Array(data.buffer)),
  );

const port = (field: number, name: string, type: number, ...dimensions: ReadonlyArray<string>) => {
  const sizes = dimensions.map((name) => message(1, bytes(2, name)));
  return message(
    field,
    bytes(1, name),
    message(2, message(1, count(1, type), message(2, ...sizes))),
  );
};

/** The graph for a vocabulary of `tokens`, its numbers drawn from `next`. Where it
 *  is not `ofBatch`, a text has one vector in every batch. */
export const smallModel = (tokens: number, next: () => number, ofBatch: boolean): Uint8Array => {
  const drawn = (rows: number, scale: number) =>
    Float32Array.from({ length: rows * WIDTH }, () => (next() / 2 ** 31 - 1) * scale);
  const graph = [
    node('Gather', ['rows', 'input_ids'], 'embedded'),
    node('Cast', ['attention_mask'], 'mask', ['to', FLOAT]),
    node('Unsqueeze', ['mask', 'last'], 'kept'),
    node('Mul', ['embedded', 'kept'], 'last_hidden_state'),
    node('ReduceSum', ['last_hidden_state', 'middle'], 'summed', ['keepdims', 0]),
    node('Shape', ['input_ids'], 'shape'),
    node('Cast', ['shape'], 'sizes', ['to', FLOAT]),
    node('MatMul', ['sizes', 'ofSizes'], 'batch'),
    node('Add', ['summed', 'batch'], 'sentence_embedding'),
    bytes(2, 'small'),
    tensor('rows', FLOAT, [tokens, WIDTH], drawn(tokens, 1)),
    tensor('ofSizes', FLOAT, [2, WIDTH], drawn(2, 0.2 * Number(ofBatch))),
    tensor('last', INT64, [1], BigInt64Array.of(2n)),
    tensor('middle', INT64, [1], BigInt64Array.of(1n)),
    port(11, 'input_ids', INT64, 'batch_size', 'sequence_length'),
    port(11, 'attention_mask', INT64, 'batch_size', 'sequence_length'),
    port(12, 'last_hidden_state', FLOAT, 'batch_size', 'sequence_length', 'width'),
    port(12, 'sentence_embedding', FLOAT, 'batch_size', 'width'),
  ];
  return Buffer.concat([count(1, 8), message(8, bytes(1, ''), count(2, 17)), message(7, ...graph)]);
};
