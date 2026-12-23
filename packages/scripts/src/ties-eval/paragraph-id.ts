/** A paragraph id without the book code the vector index qualifies it by (`DA:130.3740`). */
export const bareId = (id: string): string => id.slice(id.indexOf(':') + 1);
