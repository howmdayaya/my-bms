import { createRouter, createWebHistory } from 'vue-router'
import { useUserStore } from '@/stores'

const routes = [
  {
    path: '/login',
    component: () => import('@/views/login/LoginPage.vue'),
  },
  {
    path: '/',
    component: () => import('@/views/layout/LayoutContainer.vue'),
    redirect: 'article/manage',
    children: [
      {
        path: 'article/manage',
        component: () => import('@/views/article/ArticleManage.vue'),
      },
      {
        path: 'article/channel',
        component: () => import('@/views/article/ArticleChannel.vue'),
      },
      {
        path: 'user/profile',
        component: () => import('@/views/user/UserProfile.vue'),
      },
      {
        path: 'user/avatar',
        component: () => import('@/views/user/UserAvatar.vue'),
      },
      {
        path: 'user/password',
        component: () => import('@/views/user/UserPassword.vue'),
      },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
})

// 路由守卫（登录）
// 根据返回值决定， undefined和true 放行    默认就是放行
// false 拦截回到from地址
router.beforeEach((to,from)=>{
  // 1. 未登录，如果访问非登录页，跳转到登录页，其他情况放行
  const useStore = useUserStore()
  if (!useStore.token && to.path !== '/login') {
    return '/login'
  }else{
    // 2. 已登录，跳转到首页
    return true
  }
})

export default router
