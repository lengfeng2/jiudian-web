<template>
  <div class="profile-page page-container">
    <div class="profile-content">
      <div class="profile-header">
        <div class="avatar-section">
          <img :src="user?.avatar" alt="头像" class="avatar" />
          <button class="change-avatar-btn">更换头像</button>
        </div>
        <div class="info-section">
          <h1 class="nickname">{{ user?.nickname }}</h1>
          <div class="user-level">
            <span class="level-badge">VIP {{ user?.level }}</span>
            <span class="points">{{ user?.points }} 积分</span>
          </div>
        </div>
      </div>

      <div class="profile-form">
        <h2>个人信息</h2>
        <form @submit.prevent="handleUpdate">
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">用户名</label>
              <input
                v-model="form.username"
                type="text"
                class="form-input"
                disabled
              />
            </div>
            <div class="form-group">
              <label class="form-label">昵称</label>
              <input
                v-model="form.nickname"
                type="text"
                class="form-input"
                placeholder="请输入昵称"
              />
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">手机号</label>
              <input
                v-model="form.phone"
                type="tel"
                class="form-input"
                placeholder="请输入11位手机号"
                maxlength="11"
                @input="validatePhone"
              />
              <p v-if="phoneError" class="error-text">{{ phoneError }}</p>
            </div>
            <div class="form-group">
              <label class="form-label">邮箱</label>
              <input
                v-model="form.email"
                type="email"
                class="form-input"
                placeholder="请输入邮箱"
              />
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">性别</label>
            <div class="gender-options">
              <label class="gender-option">
                <input
                  v-model="form.gender"
                  type="radio"
                  value="male"
                />
                <span>男</span>
              </label>
              <label class="gender-option">
                <input
                  v-model="form.gender"
                  type="radio"
                  value="female"
                />
                <span>女</span>
              </label>
              <label class="gender-option">
                <input
                  v-model="form.gender"
                  type="radio"
                  value="unknown"
                />
                <span>保密</span>
              </label>
            </div>
          </div>
          <div v-if="message" class="message" :class="{ success: messageSuccess }">
            {{ message }}
          </div>
          <button type="submit" class="btn btn-primary save-btn" :disabled="loading">
            {{ loading ? '保存中...' : '保存修改' }}
          </button>
        </form>
      </div>

      <div class="quick-actions">
        <h2>快捷操作</h2>
        <div class="action-grid">
          <router-link to="/orders" class="action-card">
            <div class="action-icon">📋</div>
            <span>我的订单</span>
          </router-link>
          <router-link to="/favorites" class="action-card">
            <div class="action-icon">❤️</div>
            <span>我的收藏</span>
          </router-link>
          <router-link to="/coupons" class="action-card">
            <div class="action-icon">🎫</div>
            <span>优惠券</span>
          </router-link>
          <router-link to="/messages" class="action-card">
            <div class="action-icon">🔔</div>
            <span>消息通知</span>
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useUserStore } from '@/stores/user'
import type { User } from '@/types'

const userStore = useUserStore()
const user = computed(() => userStore.user)

const form = ref({
  username: '',
  nickname: '',
  phone: '',
  email: '',
  gender: 'unknown' as User['gender']
})
const message = ref('')
const messageSuccess = ref(false)
const loading = ref(false)
const phoneError = ref('')

const phoneRegex = /^1[3-9]\d{9}$/

function validatePhone() {
  if (!form.value.phone) {
    phoneError.value = ''
    return
  }
  const digitsOnly = form.value.phone.replace(/\D/g, '')
  form.value.phone = digitsOnly
  
  if (!phoneRegex.test(form.value.phone)) {
    phoneError.value = '请输入有效的11位手机号'
  } else {
    phoneError.value = ''
  }
}

watch(user, (newUser) => {
  if (newUser) {
    form.value = {
      username: newUser.username,
      nickname: newUser.nickname,
      phone: newUser.phone,
      email: newUser.email,
      gender: newUser.gender
    }
  }
}, { immediate: true })

async function handleUpdate() {
  message.value = ''
  
  if (form.value.phone && !phoneRegex.test(form.value.phone)) {
    phoneError.value = '请输入有效的11位手机号'
    messageSuccess.value = false
    message.value = '手机号格式不正确'
    return
  }
  
  if (form.value.email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(form.value.email)) {
      messageSuccess.value = false
      message.value = '邮箱格式不正确'
      return
    }
  }
  
  loading.value = true
  
  await new Promise(resolve => setTimeout(resolve, 500))
  
  const result = userStore.updateProfile({
    nickname: form.value.nickname,
    phone: form.value.phone,
    email: form.value.email,
    gender: form.value.gender
  })
  
  loading.value = false
  
  messageSuccess.value = result.success
  message.value = result.message
}
</script>

<style scoped>
.profile-page {
  max-width: 900px;
  margin: 0 auto;
}

.profile-header {
  background: white;
  border-radius: 12px;
  padding: 32px;
  display: flex;
  align-items: center;
  gap: 32px;
  margin-bottom: 24px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}

.avatar-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.avatar {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  object-fit: cover;
  border: 4px solid #e5e7eb;
}

.change-avatar-btn {
  background: none;
  border: 1px solid #d1d5db;
  color: #6b7280;
  padding: 6px 16px;
  border-radius: 6px;
  font-size: 13px;
  cursor: pointer;
  transition: all 0.3s;
}

.change-avatar-btn:hover {
  border-color: #667eea;
  color: #667eea;
}

.info-section {
  flex: 1;
}

.nickname {
  font-size: 28px;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 8px;
}

.user-level {
  display: flex;
  gap: 16px;
  align-items: center;
}

.level-badge {
  background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%);
  color: white;
  padding: 4px 12px;
  border-radius: 20px;
  font-size: 13px;
  font-weight: 500;
}

.points {
  color: #6b7280;
  font-size: 14px;
}

.profile-form,
.quick-actions {
  background: white;
  border-radius: 12px;
  padding: 32px;
  margin-bottom: 24px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}

.profile-form h2,
.quick-actions h2 {
  font-size: 18px;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 24px;
  padding-bottom: 12px;
  border-bottom: 1px solid #e5e7eb;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.form-input:disabled {
  background: #f3f4f6;
  color: #9ca3af;
}

.gender-options {
  display: flex;
  gap: 24px;
}

.gender-option {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  color: #374151;
}

.gender-option input {
  width: 16px;
  height: 16px;
  cursor: pointer;
}

.message {
  padding: 12px 16px;
  border-radius: 8px;
  font-size: 14px;
  margin-bottom: 16px;
}

.message.success {
  background: #f0fdf4;
  color: #166534;
}

.message:not(.success) {
  background: #fef2f2;
  color: #dc2626;
}

.error-text {
  color: #dc2626;
  font-size: 12px;
  margin-top: 4px;
}

.save-btn {
  padding: 12px 32px;
  font-size: 15px;
}

.action-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.action-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 24px;
  background: #f9fafb;
  border-radius: 12px;
  text-decoration: none;
  transition: all 0.3s;
}

.action-card:hover {
  background: #f0f9ff;
  transform: translateY(-2px);
}

.action-icon {
  font-size: 32px;
}

.action-card span {
  color: #374151;
  font-size: 14px;
  font-weight: 500;
}

@media (max-width: 768px) {
  .profile-header {
    flex-direction: column;
    text-align: center;
  }
  
  .form-row {
    grid-template-columns: 1fr;
  }
  
  .action-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
