export function savedRankMathScore(available: boolean, value: unknown): number | null {
  return available && typeof value === 'number' && Number.isFinite(value) && value >= 0 && value <= 100
    ? value
    : null
}
