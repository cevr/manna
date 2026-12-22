declare module 'virtual:record-files' {
  /** Where each file of the records' words is served, by its name. */
  const addresses: ReadonlyArray<readonly [string, string]>;
  export default addresses;
}
