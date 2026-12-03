// Guards shared by the interactive touches. Scripted motion must check
// these itself: the reduced-motion rule in global.css only stops CSS.
export const prefersStill = (): boolean => matchMedia("(prefers-reduced-motion: reduce)").matches;
export const finePointer = (): boolean => matchMedia("(hover: hover) and (pointer: fine)").matches;

/** One step of a damped spring pulling `x` towards `target`. Returns [x, v]. */
export function spring(x: number, v: number, target: number, dt: number, k = 120, c = 9): [number, number] {
  const a = -k * (x - target) - c * v;
  v += a * dt;
  return [x + v * dt, v];
}
