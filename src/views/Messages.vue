<template>
  <div class="messages-page page-container">
    <div class="page-header">
      <h1 class="page-title">消息通知</h1>
      <button
        v-if="unreadCount > 0"
        @click="markAllAsRead"
        class="mark-all-btn"
      >
        全部已读
      </button>
    </div>

    <div class="message-tabs">
      <button
        v-for="tab in tabs"
        :key="tab.value"
        class="tab-btn"
        :class="{ active: activeTab === tab.value }"
        @click="activeTab = tab.value"
      >
        {{ tab.label }}
        <span v-if="getUnreadCount(tab.value) > 0" class="tab-badge">
          {{ getUnreadCount(tab.value) }}
        </span>
      </button>
    </div>

    <div v-if="loading" class="loading">
      <div class="spinner"></div>
    </div>

    <template v-else>
      <div v-if="filteredMessages.length > 0" class="message-list">
        <div
          v-for="message in filteredMessages"
          :key="message.id"
          class="message-card card"
          :class="{ unread: !message.isRead }"
          @click="readMessage(message)"
        >
          <div class="message-icon">
            <span class="icon">{{ getMessageIcon(message.type) }}</span>
            <span v-if="!message.isRead" class="unread-dot"></span>
          </div>
          <div class="message-content">
            <div class="message-header">
              <h3 class="message-title">{{ message.title }}</h3>
              <span class="message-time">{{ formatTime(message.createdAt) }}</span>
            </div>
            <p class="message-text">{{ message.content }}</p>
          </div>
        </div>
      </div>

      <div v-else class="empty-state">
        <div class="empty-state-icon">🔔</div>
        <p class="empty-state-text">暂无消息</p>
        <p class="empty-hint">您的消息通知将显示在这里</p>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, onMounted } from 'vue'
import { useMessageStore } from '@/stores/message'
import type { Message } from '@/types'

const messageStore = useMessageStore()

const loading = ref(false)

const tabs = [
  { label: '全部', value: 'all' },
  { label: '订单通知', value: 'order' },
  { label: '优惠券', value: 'coupon' },
  { label: '活动通知', value: 'promotion' },
  { label: '系统消息', value: 'system' }
]

const activeTab = ref('all')

const unreadCount = computed(() => messageStore.unreadCount)

const filteredMessages = computed<Message[]>(() => {
  switch (activeTab.value) {
    case 'order':
      return messageStore.orderMessages
    case 'coupon':
      return messageStore.couponMessages
    case 'promotion':
      return messageStore.promotionMessages
    case 'system':
      return messageStore.systemMessages
    default:
      return messageStore.messageList
  }
})

function getUnreadCount(tabValue: string): number {
  const messages = tabValue === 'all' 
    ? messageStore.unreadMessages
    : messageStore.unreadMessages.filter(m => m.type === tabValue)
  return messages.length
}

function getMessageIcon(type: Message['type']): string {
  const iconMap: Record<Message['type'], string> = {
    system: '⚙️',
    order: '📋',
    coupon: '🎫',
    promotion: '🎉'
  }
  return iconMap[type] || '📩'
}

function formatTime(dateStr: string): string {
  const date = new Date(dateStr)
  const now = new Date()
  const diff = now.getTime() - date.getTime()
  const minutes = Math.floor(diff / (1000 * 60))
  const hours = Math.floor(diff / (1000 * 60 * 60))
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))

  if (minutes < 1) return '刚刚'
  if (minutes < 60) return `${minutes}分钟前`
  if (hours < 24) return `${hours}小时前`
  if (days < 7) return `${days}天前`
  
  return `${date.getMonth() + 1}/${date.getDate()} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`
}

function readMessage(message: Message) {
  if (!message.isRead) {
    messageStore.markAsRead(message.id)
  }
}

function markAllAsRead() {
  messageStore.markAllAsRead()
}

onMounted(() => {
  messageStore.fetchMessages()
})
</script>

<style scoped>
.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.mark-all-btn {
  background: none;
  border: none;
  color: #667eea;
  font-size: 14px;
  cursor: pointer;
}

.mark-all-btn:hover {
  text-decoration: underline;
}

.message-tabs {
  display: flex;
  gap: 8px;
  margin-bottom: 24px;
  flex-wrap: wrap;
}

.tab-btn {
  position: relative;
  padding: 10px 24px;
  border: 1px solid #d1d5db;
  border-radius: 20px;
  background: white;
  font-size: 14px;
  color: #6b7280;
  cursor: pointer;
  transition: all 0.3s;
}

.tab-btn:hover {
  border-color: #667eea;
  color: #667eea;
}

.tab-btn.active {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-color: transparent;
  color: white;
}

.tab-badge {
  position: absolute;
  top: -6px;
  right: -6px;
  min-width: 18px;
  height: 18px;
  padding: 0 5px;
  background: #ef4444;
  color: white;
  border-radius: 10px;
  font-size: 11px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.message-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.message-card {
  display: flex;
  gap: 16px;
  padding: 20px;
  cursor: pointer;
  transition: all 0.3s;
}

.message-card:hover {
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
}

.message-card.unread {
  background: #f8f9ff;
  border-left: 3px solid #667eea;
}

.message-icon {
  position: relative;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: #f3f4f6;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.message-card.unread .message-icon {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.icon {
  font-size: 24px;
}

.unread-dot {
  position: absolute;
  top: 0;
  right: 0;
  width: 10px;
  height: 10px;
  background: #ef4444;
  border-radius: 50%;
  border: 2px solid white;
}

.message-content {
  flex: 1;
  min-width: 0;
}

.message-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
  margin-bottom: 8px;
}

.message-title {
  font-size: 15px;
  font-weight: 600;
  color: #1f2937;
}

.message-card.unread .message-title {
  font-weight: 700;
}

.message-time {
  font-size: 12px;
  color: #9ca3af;
  flex-shrink: 0;
}

.message-text {
  font-size: 13px;
  color: #6b7280;
  line-height: 1.6;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.empty-hint {
  font-size: 14px;
  color: #9ca3af;
}

@media (max-width: 768px) {
  .message-tabs {
    overflow-x: auto;
    padding-bottom: 8px;
  }
  
  .page-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }
}
</style>
