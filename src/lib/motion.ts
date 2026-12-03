// Guards shared by the interactive touches. Scripted motion must check
// these itself: the reduced-motion rule in global.css only stops CSS.
export const prefersStill = (): boolean => matchMedia("(prefers-reduced-motion: reduce)").matches;
export const finePointer = (): boolean => matchMedia("(hover: hover) and (pointer: fine)").matches;
