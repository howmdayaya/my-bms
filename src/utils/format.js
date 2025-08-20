// 格式化时间

import { dayjs } from 'element-plus'

export const formatDate = (time) => {
  return dayjs(time).format('YYYY年MM月DD日 HH:mm:ss')
}
