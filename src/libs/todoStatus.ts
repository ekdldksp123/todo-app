import { ToDo, TodoStatus } from '../types'
import { isWithinThreeDays } from './utils'

interface TodoStatusMeta {
  label: string
  background: string
}

/** 상태별 화면 표시 메타데이터 (라벨 + 배경색) */
export const TODO_STATUS_META: Record<TodoStatus, TodoStatusMeta> = {
  todo: { label: 'Todo', background: 'bg-[#ff4747]' },
  imminent: { label: '3 days left', background: 'bg-[#00bcb4]' },
  done: { label: 'Complete', background: 'bg-[#c4e86b]' },
}

/**
 * 완료 여부와 마감 임박 여부로 할 일을 분류한다. (Home 목록 그룹핑 기준)
 * 완료된 항목은 마감이 임박했더라도 'done' 으로 본다.
 */
export const classifyTodo = (todo: ToDo): TodoStatus => {
  if (todo.done) return 'done'
  if (isWithinThreeDays(todo.deadline)) return 'imminent'
  return 'todo'
}
