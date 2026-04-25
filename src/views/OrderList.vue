<template>
  <div class="order-list-page page-container">
    <h1 class="page-title">我的订单</h1>
    
    <div class="order-tabs">
      <button
        v-for="tab in tabs"
        :key="tab.value"
        class="tab-btn"
        :class="{ active: activeTab === tab.value }"
        @click="activeTab = tab.value"
      >
        {{ tab.label }}
        <span v-if="getTabCount(tab.value) > 0" class="tab-count">
          ({{ getTabCount(tab.value) }})
        </span>
      </button>
    </div>

    <div v-if="loading" class="loading">
      <div class="spinner"></div>
    </div>

    <template v-else>
      <div v-if="filteredOrders.length > 0" class="order-list">
        <div
          v-for="order in filteredOrders"
          :key="order.id"
          class="order-card card"
          @click="navigateToDetail(order.id)"
        >
          <div class="order-header">
            <span class="order-no">订单号：{{ order.orderNo }}</span>
            <span class="order-status" :class="order.status">
              {{ getStatusText(order.status) }}
            </span>
          </div>
          <div class="order-body">
            <img :src="order.hotelImage" :alt="order.hotelName" class="hotel-image" />
            <div class="order-info">
              <h3 class="hotel-name">{{ order.hotelName }}</h3>
              <p class="room-name">{{ order.roomTypeName }}</p>
              <div class="order-dates">
                <span>{{ order.checkInDate }} 入住</span>
                <span class="date-separator">›</span>
                <span>{{ order.checkOutDate }} 离店</span>
                <span class="nights">共 {{ order.nightCount }} 晚</span>
              </div>
              <div class="order-contact">
                入住人：{{ order.contactName }} · {{ order.contactPhone }}
              </div>
            </div>
            <div class="order-price">
              <div class="price-info">
                <span v-if="order.discountAmount > 0" class="discount-info">
                  已优惠 ¥{{ order.discountAmount }}
                </span>
              </div>
              <div class="total-price">
                <span class="price-label">订单总价</span>
                <span class="price-value">¥{{ order.totalPrice }}</span>
              </div>
            </div>
          </div>
          <div class="order-actions">
            <button
              v-if="order.status === 'pending'"
              @click.stop="handlePay(order)"
              class="btn btn-primary action-btn"
            >
              立即支付
            </button>
            <button
              v-if="order.status === 'pending'"
              @click.stop="handleCancel(order)"
              class="btn btn-secondary action-btn"
            >
              取消订单
            </button>
            <button
              v-if="order.status === 'confirmed'"
              @click.stop="handleContact(order)"
              class="btn btn-secondary action-btn"
            >
              联系客服
            </button>
            <button
              v-if="order.status === 'checkout'"
              @click.stop="handleReview(order)"
              class="btn btn-primary action-btn"
            >
              去评价
            </button>
            <button
              @click.stop="navigateToDetail(order.id)"
              class="btn btn-secondary action-btn"
            >
              查看详情
            </button>
          </div>
        </div>
      </div>

      <div v-else class="empty-state">
        <div class="empty-state-icon">📋</div>
        <p class="empty-state-text">暂无订单</p>
        <router-link to="/hotels" class="btn btn-primary">去预订</router-link>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useOrderStore } from '@/stores/order'
import type { Order } from '@/types'

const router = useRouter()
const orderStore = useOrderStore()

const loading = ref(false)

const tabs = [
  { label: '全部订单', value: 'all' },
  { label: '待处理', value: 'pending' },
  { label: '已完成', value: 'completed' },
  { label: '已取消', value: 'cancelled' }
]

const activeTab = ref('all')

const filteredOrders = computed<Order[]>(() => {
  switch (activeTab.value) {
    case 'pending':
      return orderStore.pendingOrders
    case 'completed':
      return orderStore.completedOrders
    case 'cancelled':
      return orderStore.cancelledOrders
    default:
      return orderStore.orderList
  }
})

function getTabCount(tabValue: string): number {
  switch (tabValue) {
    case 'pending':
      return orderStore.pendingOrders.length
    case 'completed':
      return orderStore.completedOrders.length
    case 'cancelled':
      return orderStore.cancelledOrders.length
    default:
      return orderStore.orderList.length
  }
}

function getStatusText(status: Order['status']): string {
  const statusMap: Record<Order['status'], string> = {
    pending: '待支付',
    paid: '已支付',
    confirmed: '已确认',
    checkin: '已入住',
    checkout: '已离店',
    cancelled: '已取消',
    refunded: '已退款'
  }
  return statusMap[status] || status
}

function navigateToDetail(orderId: string) {
  router.push(`/orders/${orderId}`)
}

async function handlePay(order: Order) {
  loading.value = true
  await new Promise(resolve => setTimeout(resolve, 1000))
  orderStore.updateOrderStatus(order.id, 'paid')
  orderStore.updateOrderStatus(order.id, 'confirmed')
  loading.value = false
}

async function handleCancel(order: Order) {
  if (!confirm('确定要取消订单吗？')) return
  orderStore.cancelOrder(order.id)
}

function handleContact(order: Order) {
  alert('客服热线：400-888-8888\n工作时间：9:00-21:00')
}

function handleReview(order: Order) {
  alert('评价功能开发中...')
}

onMounted(() => {
  orderStore.fetchOrders()
})
</script>

<style scoped>
.order-tabs {
  display: flex;
  gap: 8px;
  margin-bottom: 24px;
}

.tab-btn {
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

.tab-count {
  margin-left: 4px;
}

.order-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.order-card {
  cursor: pointer;
}

.order-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 24px;
  background: #f9fafb;
  border-bottom: 1px solid #e5e7eb;
}

.order-no {
  font-size: 13px;
  color: #6b7280;
}

.order-status {
  font-size: 13px;
  font-weight: 500;
  padding: 4px 12px;
  border-radius: 4px;
}

.order-status.pending {
  background: #fef3c7;
  color: #b45309;
}

.order-status.paid,
.order-status.confirmed {
  background: #dcfce7;
  color: #166534;
}

.order-status.checkin,
.order-status.checkout {
  background: #dbeafe;
  color: #1e40af;
}

.order-status.cancelled,
.order-status.refunded {
  background: #f3f4f6;
  color: #6b7280;
}

.order-body {
  display: flex;
  gap: 20px;
  padding: 20px 24px;
}

.hotel-image {
  width: 160px;
  height: 120px;
  border-radius: 8px;
  object-fit: cover;
  flex-shrink: 0;
}

.order-info {
  flex: 1;
}

.hotel-name {
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 6px;
}

.room-name {
  font-size: 13px;
  color: #6b7280;
  margin-bottom: 12px;
}

.order-dates {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: #4b5563;
  margin-bottom: 8px;
}

.date-separator {
  color: #d1d5db;
}

.nights {
  background: #f0f9ff;
  color: #0369a1;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 12px;
  margin-left: 8px;
}

.order-contact {
  font-size: 12px;
  color: #9ca3af;
}

.order-price {
  text-align: right;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.discount-info {
  font-size: 12px;
  color: #16a34a;
  margin-bottom: 8px;
}

.price-label {
  font-size: 13px;
  color: #6b7280;
}

.price-value {
  font-size: 20px;
  font-weight: 700;
  color: #ef4444;
}

.order-actions {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding: 16px 24px;
  border-top: 1px solid #f3f4f6;
}

.action-btn {
  padding: 8px 20px;
  font-size: 13px;
}

@media (max-width: 768px) {
  .order-tabs {
    overflow-x: auto;
    padding-bottom: 8px;
  }
  
  .order-body {
    flex-direction: column;
  }
  
  .hotel-image {
    width: 100%;
    height: 200px;
  }
  
  .order-price {
    text-align: left;
    align-items: flex-start;
  }
  
  .order-actions {
    flex-wrap: wrap;
  }
}
</style>
