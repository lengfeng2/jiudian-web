import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Message } from '@/types'
import { sampleMessages } from '@/mock/data'

export const useMessageStore = defineStore('message', () => {
  const messageList = ref<Message[]>([...sampleMessages])
  const loading = ref(false)

  const unreadCount = computed(() => {
    return messageList.value.filter(m => !m.isRead).length
  })

  const unreadMessages = computed(() => {
    return messageList.value.filter(m => !m.isRead)
  })

  const systemMessages = computed(() => {
    return messageList.value.filter(m => m.type === 'system')
  })

  const orderMessages = computed(() => {
    return messageList.value.filter(m => m.type === 'order')
  })

  const couponMessages = computed(() => {
    return messageList.value.filter(m => m.type === 'coupon')
  })

  const promotionMessages = computed(() => {
    return messageList.value.filter(m => m.type === 'promotion')
  })

  function getMessageById(id: string): Message | undefined {
    return messageList.value.find(m => m.id === id)
  }

  function markAsRead(messageId: string): boolean {
    const message = messageList.value.find(m => m.id === messageId)
    if (message && !message.isRead) {
      message.isRead = true
      message.readAt = new Date().toISOString()
      return true
    }
    return false
  }

  function markAllAsRead(): number {
    let count = 0
    messageList.value.forEach(m => {
      if (!m.isRead) {
        m.isRead = true
        m.readAt = new Date().toISOString()
        count++
      }
    })
    return count
  }

  function deleteMessage(messageId: string): boolean {
    const index = messageList.value.findIndex(m => m.id === messageId)
    if (index !== -1) {
      messageList.value.splice(index, 1)
      return true
    }
    return false
  }

  function addMessage(message: Omit<Message, 'id' | 'isRead' | 'createdAt'>): Message {
    const newMessage: Message = {
      id: 'msg_' + Date.now(),
      ...message,
      isRead: false,
      createdAt: new Date().toISOString()
    }
    messageList.value.unshift(newMessage)
    return newMessage
  }

  async function fetchMessages(): Promise<void> {
    loading.value = true
    await new Promise(resolve => setTimeout(resolve, 300))
    loading.value = false
  }

  return {
    messageList,
    loading,
    unreadCount,
    unreadMessages,
    systemMessages,
    orderMessages,
    couponMessages,
    promotionMessages,
    getMessageById,
    markAsRead,
    markAllAsRead,
    deleteMessage,
    addMessage,
    fetchMessages
  }
})
