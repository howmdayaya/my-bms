import axios from 'axios'
import { useUserStore } from '@/stores'
import { ElMessage } from 'element-plus'
import router from '@/router'



const baseURL = 'https://big-event-vue-api-t.itheima.net'

const instance = axios.create({
  // 基础路径
  baseURL,
  timeout: 5000
})

// 请求拦截器
instance.interceptors.request.use(
  (config) => {
    // 携带token
    const userStore = useUserStore()
    if (userStore.token) {
      config.headers.Authorization = userStore.token
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// 响应拦截器
instance.interceptors.response.use(
  (response) => {
    // 处理响应数据
    if (response.data.code === 0) {
      return response
    }
    // 处理错误提示, 并抛出
    ElMessage.error(response.data.message || '请求失败')
    return Promise.reject(response.data)
  },
  (error) => {
    // 处理401错误 => 权限不足 或 token 过期 => 拦截到登录
    if (error.response.status === 401) {
      router.push('/login')
    }

    // 默认错误提示
    ElMessage.error(error.response.data.message || '请求失败')
    return Promise.reject(error)
  }
)

export default instance
export { baseURL }

