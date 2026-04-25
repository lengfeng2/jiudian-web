<template>
  <div class="app-container">
    <header class="header">
      <div class="header-content">
        <router-link to="/" class="logo">
          🏨 民宿预订
        </router-link>
        <nav class="nav">
          <router-link to="/" class="nav-link">首页</router-link>
          <router-link to="/hotels" class="nav-link">房源列表</router-link>
          <router-link v-if="isLoggedIn" to="/orders" class="nav-link">我的订单</router-link>
          <router-link v-if="isLoggedIn" to="/favorites" class="nav-link">我的收藏</router-link>
          <router-link v-if="isLoggedIn" to="/coupons" class="nav-link">优惠券</router-link>
          <router-link v-if="isLoggedIn" to="/messages" class="nav-link">消息</router-link>
        </nav>
        <div class="user-section">
          <template v-if="isLoggedIn">
            <router-link to="/profile" class="user-info">
              <span class="user-name">{{ user?.nickname || user?.username }}</span>
            </router-link>
            <button @click="handleLogout" class="logout-btn">退出</button>
          </template>
          <template v-else>
            <router-link to="/login" class="login-link">登录</router-link>
            <router-link to="/register" class="register-link">注册</router-link>
          </template>
        </div>
      </div>
    </header>
    <main class="main">
      <router-view />
    </main>
    <footer class="footer">
      <p>© 2026 民宿酒店预订系统 - 让旅行更美好</p>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useUserStore } from './stores/user'

const userStore = useUserStore()
const isLoggedIn = computed(() => userStore.isLoggedIn)
const user = computed(() => userStore.user)

function handleLogout() {
  userStore.logout()
}
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.app-container {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.1);
  position: sticky;
  top: 0;
  z-index: 1000;
}

.header-content {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 20px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.logo {
  font-size: 24px;
  font-weight: bold;
  color: white;
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 8px;
}

.nav {
  display: flex;
  gap: 24px;
}

.nav-link {
  color: rgba(255, 255, 255, 0.9);
  text-decoration: none;
  font-size: 15px;
  padding: 8px 16px;
  border-radius: 6px;
  transition: all 0.3s;
}

.nav-link:hover,
.nav-link.router-link-active {
  background: rgba(255, 255, 255, 0.2);
  color: white;
}

.user-section {
  display: flex;
  align-items: center;
  gap: 16px;
}

.user-info {
  color: white;
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 8px;
}

.user-name {
  font-weight: 500;
}

.logout-btn {
  background: rgba(255, 255, 255, 0.2);
  color: white;
  border: none;
  padding: 6px 16px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  transition: all 0.3s;
}

.logout-btn:hover {
  background: rgba(255, 255, 255, 0.3);
}

.login-link,
.register-link {
  color: rgba(255, 255, 255, 0.9);
  text-decoration: none;
  font-size: 14px;
  padding: 6px 16px;
  border-radius: 6px;
  transition: all 0.3s;
}

.login-link:hover {
  background: rgba(255, 255, 255, 0.2);
}

.register-link {
  background: rgba(255, 255, 255, 0.2);
}

.register-link:hover {
  background: rgba(255, 255, 255, 0.3);
}

.main {
  flex: 1;
  background: #f5f7fa;
}

.footer {
  background: #2d3748;
  color: rgba(255, 255, 255, 0.8);
  text-align: center;
  padding: 20px;
  font-size: 14px;
}
</style>
