import { describe, expect, it } from 'vitest'
import { classifyTodo } from './todoStatus'
import { ToDo } from '../types'

const DAY = 24 * 60 * 60 * 1000

const makeTodo = (over: Partial<ToDo>): ToDo => ({
  id: 1,
  text: 'test',
  done: false,
  deadline: Date.now(),
  ...over,
})

describe('classifyTodo', () => {
  it('classifies a completed todo as "done" even if the deadline is near', () => {
    expect(classifyTodo(makeTodo({ done: true, deadline: Date.now() }))).toBe(
      'done'
    )
  })

  it('classifies an unfinished todo due within three days as "imminent"', () => {
    expect(
      classifyTodo(makeTodo({ done: false, deadline: Date.now() + 1 * DAY }))
    ).toBe('imminent')
  })

  it('classifies an unfinished todo due later than three days as "todo"', () => {
    expect(
      classifyTodo(makeTodo({ done: false, deadline: Date.now() + 10 * DAY }))
    ).toBe('todo')
  })
})
