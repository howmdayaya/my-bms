import { createPinia } from 'pinia'
import piniaPluginPersistedstate from 'pinia-plugin-persistedstate'

// pinia持久化
const pinia = createPinia()
pinia.use(piniaPluginPersistedstate)

export default pinia


// import { useUserStore } from './modules/user'
// export { useUserStore }
export * from './modules/user'