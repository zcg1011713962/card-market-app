import { ref, computed } from 'vue'

const STORAGE_KEY = 'userInfo'

// 默认数据
const defaultUserInfo = {
  nickname: '点击登录',
  avatar: '/static/user/user-default.png',
  gold: 0,
  level: 1,
  token: ''
}

// 初始化（从缓存读取）
const userInfo = ref(loadUser())

function loadUser() {
  const cache = uni.getStorageSync(STORAGE_KEY)
  return cache ? { ...defaultUserInfo, ...cache } : { ...defaultUserInfo }
}

// 登录状态
const isLogin = computed(() => !!userInfo.value.token)

export function useUserStatus() {

  const loginSuccess = (user) => {
    userInfo.value = {
      ...defaultUserInfo,
      ...user
    }
    uni.setStorageSync(STORAGE_KEY, userInfo.value)
  }

  const logout = () => {
    userInfo.value = { ...defaultUserInfo }
    uni.removeStorageSync(STORAGE_KEY)
  }

  return {
    userInfo,
    isLogin,
    loginSuccess,
    logout
  }
}