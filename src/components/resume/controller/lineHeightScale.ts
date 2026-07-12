export const LINE_HEIGHT_SCALE: number[] = [1, 1.05, 1.1, 1.15, 1.2, 1.25, 1.3, 1.35, 1.4, 1.45, 1.5];

export function pxToLevel(px: number): number {
  const index = LINE_HEIGHT_SCALE.indexOf(px);
  return index === -1 ? 0 : index;
}

export function levelToPx(level: number): number {
  return LINE_HEIGHT_SCALE[level] ?? LINE_HEIGHT_SCALE[0];
}