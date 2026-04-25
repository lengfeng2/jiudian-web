import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { User } from '@/types'
import { defaultUser } from '@/mock/data'

export const useUserStore = defineStore('user', () => {
  const user = ref<User | null>(null)
  const token = ref<string | null>(null)

  const isLoggedIn = computed(() => !!user.value)

  function login(username: string, password: string): { success: boolean; message: string } {
    if (username === 'demo' && password === '123456') {
      user.value = { ...defaultUser }
      token.value = 'mock-jwt-token-' + Date.now()
      localStorage.setItem('token', token.value)
      localStorage.setItem('user', JSON.stringify(user.value))
      return { success: true, message: '登录成功' }
    }
    return { success: false, message: '用户名或密码错误' }
  }

  function register(userData: Partial<User> & { password: string }): { success: boolean; message: string } {
    const newUser: User = {
      id: 'user_' + Date.now(),
      username: userData.username || '',
      password: userData.password,
      nickname: userData.nickname || userData.username || '',
      avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20portrait%20friendly%20smiling%20face%20simple%20style&image_size=square',
      phone: userData.phone || '',
      email: userData.email || '',
      gender: userData.gender || 'unknown',
      createdAt: new Date().toISOString(),
      level: 1,
      points: 0
    }
    user.value = newUser
    token.value = 'mock-jwt-token-' + Date.now()
    localStorage.setItem('token', token.value)
    localStorage.setItem('user', JSON.stringify(user.value))
    return { success: true, message: '注册成功' }
  }

  function logout() {
    user.value = null
    token.value = null
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  }

  function updateProfile(data: Partial<User>): { success: boolean; message: string } {
    if (user.value) {
      user.value = { ...user.value, ...data }
      localStorage.setItem('user', JSON.stringify(user.value))
      return { success: true, message: '更新成功' }
    }
    return { success: false, message: '请先登录' }
  }

  function loadFromStorage() {
    const savedToken = localStorage.getItem('token')
    const savedUser = localStorage.getItem('user')
    if (savedToken && savedUser) {
      try {
        user.value = JSON.parse(savedUser)
        token.value = savedToken
      } catch {
        logout()
      }
    }
  }

  return {
    user,
    token,
    isLoggedIn,
    login,
    register,
    logout,
    updateProfile,
    loadFromStorage
  }
})
