import { beforeEach, describe, expect, it, vi } from 'vitest'
import { getSearchFilter, setSearchFilter } from './searchFilterStorage'

beforeEach(() => {
  const store: Record<string, string> = {}
  vi.stubGlobal('localStorage', {
    getItem: (key: string) => store[key] ?? null,
    setItem: (key: string, value: string) => {
      store[key] = value
    },
    removeItem: (key: string) => {
      delete store[key]
    },
    clear: () => {},
  })
})

describe('searchFilterStorage', () => {
  it('returns null when nothing is stored', () => {
    expect(getSearchFilter()).toBeNull()
  })

  it('round-trips a stored filter through set/get', () => {
    setSearchFilter({ keyword: 'buy', period: '2026-07-28', status: 'todo' })
    expect(getSearchFilter()).toEqual({
      keyword: 'buy',
      period: '2026-07-28',
      status: 'todo',
    })
  })
})
