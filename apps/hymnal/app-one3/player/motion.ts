/**
 * Whether the system's Reduce Motion is on, re-rendering on change: One's
 * `useReducedMotion` on a phone. The web's is `motion.web.ts`, as One 3.2.1's
 * web build cannot resolve the module its own hook pulls in.
 */

export { useReducedMotion } from 'one';
