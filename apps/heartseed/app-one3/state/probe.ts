/** A probe's page: `page` in a development build, and in any other `nothing`, which opens and does nothing. */
export const probing = <Page>(dev: boolean, page: Page, nothing: Page): Page => {
  if (dev) return page;
  return nothing;
};
