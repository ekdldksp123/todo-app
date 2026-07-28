import { describe, expect, it } from 'vitest'
import { filterTodos } from './filterTodos'
import { ToDo } from '../types'

const at = (y: number, m: number, d: number) => new Date(y, m - 1, d).getTime()

const todos: ToDo[] = [
  { id: 1, text: 'buy milk', done: false, deadline: at(2026, 3, 1) },
  { id: 2, text: 'buy eggs', done: true, deadline: at(2026, 3, 5) },
  { id: 3, text: 'read book', done: false, deadline: at(2026, 12, 1) },
]

describe('filterTodos', () => {
  it('returns the list unchanged when there is no filter', () => {
    expect(filterTodos(todos, null)).toBe(todos)
  })

  it('filters by keyword, case-insensitively', () => {
    const result = filterTodos(todos, { keyword: 'BUY' })
    expect(result.map((t) => t.id)).toEqual([1, 2])
  })

  it('keeps only todos due on or before the period', () => {
    const result = filterTodos(todos, { period: '2026-06-01' })
    expect(result.map((t) => t.id)).toEqual([1, 2])
  })

  it('filters by "done" status', () => {
    expect(filterTodos(todos, { status: 'done' }).map((t) => t.id)).toEqual([2])
  })

  it('"todo" status keeps every not-done item (documented current behavior)', () => {
    expect(filterTodos(todos, { status: 'todo' }).map((t) => t.id)).toEqual([
      1, 3,
    ])
  })

  it('"all" status keeps everything', () => {
    expect(filterTodos(todos, { status: 'all' }).map((t) => t.id)).toEqual([
      1, 2, 3,
    ])
  })
})

describe('filterTodos - "imminent" status (deadline-relative)', () => {
  const DAY = 24 * 60 * 60 * 1000
  const list: ToDo[] = [
    { id: 10, text: 'soon', done: false, deadline: Date.now() + 1 * DAY },
    { id: 11, text: 'soon done', done: true, deadline: Date.now() + 1 * DAY },
    { id: 12, text: 'later', done: false, deadline: Date.now() + 10 * DAY },
  ]

  it('includes an unfinished todo due within three days', () => {
    expect(
      filterTodos(list, { status: 'imminent' }).map((t) => t.id)
    ).toContain(10)
  })

  it('also includes a completed todo due within three days (documented current behavior)', () => {
    expect(
      filterTodos(list, { status: 'imminent' }).map((t) => t.id)
    ).toContain(11)
  })

  it('excludes todos due later than three days', () => {
    expect(
      filterTodos(list, { status: 'imminent' }).map((t) => t.id)
    ).not.toContain(12)
  })
})
