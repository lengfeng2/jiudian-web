import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Order } from '@/types'
import { sampleOrders } from '@/mock/data'

export const useOrderStore = defineStore('order', () => {
  const orderList = ref<Order[]>([...sampleOrders])
  const currentOrder = ref<Order | null>(null)
  const loading = ref(false)

  const pendingOrders = computed(() => {
    return orderList.value.filter(o => ['pending', 'paid', 'confirmed'].includes(o.status))
  })

  const completedOrders = computed(() => {
    return orderList.value.filter(o => ['checkout', 'completed'].includes(o.status))
  })

  const cancelledOrders = computed(() => {
    return orderList.value.filter(o => ['cancelled', 'refunded'].includes(o.status))
  })

  function generateOrderNo(): string {
    const date = new Date()
    const year = date.getFullYear()
    const month = String(date.getMonth() + 1).padStart(2, '0')
    const day = String(date.getDate()).padStart(2, '0')
    const random = String(Math.floor(Math.random() * 10000)).padStart(4, '0')
    return `JD${year}${month}${day}${random}`
  }

  function createOrder(orderData: Omit<Order, 'id' | 'orderNo' | 'status' | 'createdAt'>): Order {
    const newOrder: Order = {
      id: 'order_' + Date.now(),
      orderNo: generateOrderNo(),
      ...orderData,
      status: 'pending',
      createdAt: new Date().toISOString()
    }
    orderList.value.unshift(newOrder)
    return newOrder
  }

  function getOrderById(id: string): Order | undefined {
    return orderList.value.find(o => o.id === id)
  }

  function getOrderByNo(orderNo: string): Order | undefined {
    return orderList.value.find(o => o.orderNo === orderNo)
  }

  function updateOrderStatus(orderId: string, status: Order['status']): boolean {
    const order = orderList.value.find(o => o.id === orderId)
    if (order) {
      order.status = status
      const now = new Date().toISOString()
      switch (status) {
        case 'paid':
          order.paidAt = now
          break
        case 'confirmed':
          order.confirmedAt = now
          break
        case 'checkin':
          order.checkinAt = now
          break
        case 'checkout':
          order.checkoutAt = now
          break
        case 'cancelled':
          order.cancelledAt = now
          break
        case 'refunded':
          order.refundedAt = now
          break
      }
      return true
    }
    return false
  }

  function payOrder(orderId: string): boolean {
    return updateOrderStatus(orderId, 'paid')
  }

  function cancelOrder(orderId: string): boolean {
    return updateOrderStatus(orderId, 'cancelled')
  }

  async function fetchOrders(): Promise<void> {
    loading.value = true
    await new Promise(resolve => setTimeout(resolve, 500))
    loading.value = false
  }

  async function fetchOrderById(id: string): Promise<Order | null> {
    loading.value = true
    await new Promise(resolve => setTimeout(resolve, 300))
    const order = getOrderById(id)
    currentOrder.value = order || null
    loading.value = false
    return currentOrder.value
  }

  return {
    orderList,
    currentOrder,
    loading,
    pendingOrders,
    completedOrders,
    cancelledOrders,
    createOrder,
    getOrderById,
    getOrderByNo,
    updateOrderStatus,
    payOrder,
    cancelOrder,
    fetchOrders,
    fetchOrderById
  }
})
