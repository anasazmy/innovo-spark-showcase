// Shared Lenis instance — set once on init, read by any component
import type Lenis from 'lenis';

let _lenis: Lenis | null = null;

export const setLenis = (lenis: Lenis) => { _lenis = lenis; };
export const getLenis = () => _lenis;
