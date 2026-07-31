import { ToDo } from '../types'
import { SearchFilter } from './searchFilterStorage'
import { isWithinThreeDays, parseDate } from './utils'

/**
 * 검색 필터 조건으로 할 일 목록을 거르는 순수 함수.
 * 필터가 없거나 목록이 비어있으면 원본을 그대로 돌려준다.
 */
export const filterTodos = (
  todos: ToDo[],
  filter: SearchFilter | null
): ToDo[] => {
  if (!todos.length || !filter) return todos

  const keyword = filter.keyword?.toLowerCase() ?? null
  const periodTime = filter.period ? parseDate(filter.period).getTime() : null
  const status = filter.status ?? null

  return todos.filter(({ text, deadline, done }) => {
    // 키워드 필터링 (대소문자 무시)
    if (keyword && !text.toLowerCase().includes(keyword.toLowerCase())) {
      return false
    }
    // 기간 필터링
    if (periodTime && new Date(deadline).getTime() > periodTime) return false
    // 상태 필터링
    if (status) {
      if (status === 'done' && done !== true) {
        return false
      } else if (status === 'imminent' && !isWithinThreeDays(deadline)) {
        return false
      } else if (status === 'todo' && done !== false) {
        return false
      }
    }
    return true
  })
}
