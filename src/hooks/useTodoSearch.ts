import { useCallback } from 'react'
import { getAllTodos } from '../api'
import { isWithinThreeDays, parseDate } from '../libs/utils'
import { getSearchFilter } from '../libs/searchFilterStorage'

export const useTodoSearch = () => {
  const filterTodos = useCallback(async () => {
    const data = (await getAllTodos()) ?? []

    const searchFilter = getSearchFilter()

    if (!data.length || !searchFilter) return data

    const keyword = searchFilter.keyword?.toLowerCase() ?? null
    const periodTime = searchFilter.period
      ? parseDate(searchFilter.period).getTime()
      : null
    const status = searchFilter.status ?? null

    return data.filter(({ text, deadline, done }) => {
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
  }, [])

  return { filterTodos }
}
