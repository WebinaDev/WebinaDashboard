import { describe, expect, it } from 'vitest'
import { savedRankMathScore } from './product-seo-score'

describe('savedRankMathScore', () => {
  it('returns the stored score, including zero', () => {
    expect(savedRankMathScore(true, 79)).toBe(79)
    expect(savedRankMathScore(true, 0)).toBe(0)
  })

  it('does not invent a score when unavailable or invalid', () => {
    expect(savedRankMathScore(false, 79)).toBeNull()
    expect(savedRankMathScore(true, null)).toBeNull()
    expect(savedRankMathScore(true, '79')).toBeNull()
    expect(savedRankMathScore(true, 101)).toBeNull()
    expect(savedRankMathScore(true, Number.NaN)).toBeNull()
  })
})
