declare module 'virtual:record-files' {
  /** Where each file of the records' words is served, by its name. */
  const addresses: ReadonlyArray<readonly [string, string]>;
  export default addresses;
}

declare module 'virtual:stop-files' {
  /** Where the file of a stop's words is served, by the stop's id: a rule, so no stop added lengthens it. */
  const addresses: Pick<ReadonlyMap<string, string>, 'get'>;
  export default addresses;
}

declare module 'virtual:stops-unwritten' {
  /** The stops with no words yet, by id: the opening script's list, so a stop written makes it shorter. */
  const unwritten: ReadonlyArray<string>;
  export default unwritten;
}
