import { ref } from 'vue'

// 全局登录状态
export const isLoggedIn = ref(false)

export const loginSuccess = () => {
  isLoggedIn.value = true
}

export const logout = () => {
  isLoggedIn.value = false
}

