import { describe, it, expect } from 'vitest'
import { cn, formatDate } from './utils'

describe('cn', () => {
  it('merges class names and dedupes Tailwind conflicts', () => {
    expect(cn('p-2', 'p-4')).toBe('p-4')
  })

  it('keeps non-conflicting classes', () => {
    expect(cn('text-sm', 'font-medium')).toBe('text-sm font-medium')
  })

  it('drops falsy values', () => {
    expect(cn('px-4', false && 'hidden', null, undefined, 'py-2')).toBe('px-4 py-2')
  })
})

describe('formatDate', () => {
  it('formats ISO dates in German long style', () => {
    expect(formatDate('2026-02-15', 'de')).toMatch(/15\.\s*Februar\s+2026/)
  })

  it('formats ISO dates in English long style', () => {
    expect(formatDate('2026-02-15', 'en')).toMatch(/February\s+15,\s*2026/)
  })

  it('handles full ISO datetime strings', () => {
    expect(formatDate('2026-09-20T10:30:00Z', 'de')).toMatch(/20\.\s*September\s+2026/)
  })
})
