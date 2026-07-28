import { toast } from 'sonner'

/** 데이터 처리 실패 시 공통으로 띄우는 오류 토스트 */
export const showErrorToast = (description: string) => {
  toast('오류 발생', {
    description,
    action: {
      label: '확인',
      onClick: () => {},
    },
  })
}
