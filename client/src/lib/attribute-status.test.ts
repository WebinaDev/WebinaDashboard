import { describe, expect, it } from 'vitest'
import { matchesAttributeStatus } from '../../../Modules/ai-content-module/client/lib/attribute-status'

describe('attribute category status filters', () => {
  it('distinguishes untouched categories, drafts, and confirmed templates', () => {
    expect(matchesAttributeStatus('untouched', false, false, false)).toBe(true)
    expect(matchesAttributeStatus('untouched', false, true, false)).toBe(false)
    expect(matchesAttributeStatus('untouched', true, false, false)).toBe(false)
    expect(matchesAttributeStatus('draft', false, true, false)).toBe(true)
    expect(matchesAttributeStatus('mapped', true, false, false)).toBe(true)
    expect(matchesAttributeStatus('unmapped', true, true, false)).toBe(false)
  })

  it('filters selection independently of template state', () => {
    expect(matchesAttributeStatus('selected', false, false, true)).toBe(true)
    expect(matchesAttributeStatus('selected', true, true, false)).toBe(false)
    expect(matchesAttributeStatus('unselected', true, true, false)).toBe(true)
    expect(matchesAttributeStatus('all', false, false, false)).toBe(true)
  })
})
