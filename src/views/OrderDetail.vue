<template>
  <div class="order-detail-page page-container" v-if="order">
    <div class="breadcrumb">
      <router-link to="/">首页</router-link>
      <span>›</span>
      <router-link to="/orders">我的订单</router-link>
      <span>›</span>
      <span>订单详情</span>
    </div>

    <div v-if="showSuccess" class="success-alert">
      <div class="success-icon">✅</div>
      <div class="success-content">
        <h3>预订成功！</h3>
        <p>您的订单已成功提交，我们已为您确认房间。</p>
      </div>
    </div>

    <div class="detail-content">
      <div class="main-section">
        <div class="status-card card">
          <div class="status-header">
            <span class="order-no">订单号：{{ order.orderNo }}</span>
            <span class="order-status" :class="order.status">
              {{ getStatusText(order.status) }}
            </span>
          </div>
          <div class="status-timeline">
            <div
              v-for="(step, index) in timelineSteps"
              :key="step.key"
              class="timeline-item"
              :class="{ active: isStepActive(step.key) }"
            >
              <div class="timeline-dot" :class="{ active: isStepActive(step.key) }">
                {{ step.icon }}
              </div>
              <div class="timeline-line" v-if="index < timelineSteps.length - 1"></div>
              <div class="timeline-text">
                <span class="timeline-title">{{ step.title }}</span>
                <span class="timeline-time" v-if="getStepTime(step.key)">
                  {{ getStepTime(step.key) }}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div class="hotel-card card">
          <div class="hotel-info">
            <img :src="order.hotelImage" :alt="order.hotelName" class="hotel-image" />
            <div class="hotel-details">
              <h2 class="hotel-name">{{ order.hotelName }}</h2>
              <p class="room-name">{{ order.roomTypeName }}</p>
              <div class="order-dates">
                <span class="date-range">
                  {{ order.checkInDate }} 至 {{ order.checkOutDate }}
                </span>
                <span class="nights">共 {{ order.nightCount }} 晚</span>
              </div>
            </div>
          </div>
          <div class="room-specs">
            <div class="spec-item">
              <span class="spec-label">入住人数</span>
              <span class="spec-value">{{ order.guestCount }}人</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">入住人</span>
              <span class="spec-value">{{ order.contactName }}</span>
            </div>
            <div class="spec-item">
              <span class="spec-label">联系电话</span>
              <span class="spec-value">{{ order.contactPhone }}</span>
            </div>
          </div>
          <div v-if="order.specialRequests" class="special-requests">
            <span class="label">特殊要求：</span>
            <span class="content">{{ order.specialRequests }}</span>
          </div>
        </div>

        <div class="price-card card">
          <h3>费用明细</h3>
          <div class="price-items">
            <div class="price-item">
              <span class="price-label">房费（{{ order.nightCount }}晚）</span>
              <span class="price-value">¥{{ order.pricePerNight * order.nightCount }}</span>
            </div>
            <div v-if="order.discountAmount > 0" class="price-item discount">
              <span class="price-label">
                优惠券优惠
                <span v-if="order.couponCode" class="coupon-code">({{ order.couponCode }})</span>
              </span>
              <span class="price-value">-¥{{ order.discountAmount }}</span>
            </div>
            <div class="price-total">
              <span class="total-label">实付金额</span>
              <span class="total-value">¥{{ order.totalPrice }}</span>
            </div>
          </div>
        </div>
      </div>

      <div class="sidebar">
        <div class="action-card card">
          <h3>订单操作</h3>
          <div class="action-buttons">
            <button
              v-if="order.status === 'pending'"
              @click="handlePay"
              class="btn btn-primary action-btn"
              :disabled="loading"
            >
              {{ loading ? '支付中...' : '立即支付' }}
            </button>
            <button
              v-if="order.status === 'pending'"
              @click="handleCancel"
              class="btn btn-secondary action-btn"
            >
              取消订单
            </button>
            <button
              v-if="order.status === 'confirmed' || order.status === 'checkin'"
              @click="handleContact"
              class="btn btn-secondary action-btn"
            >
              联系客服
            </button>
            <button
              v-if="order.status === 'checkout'"
              @click="handleReview"
              class="btn btn-primary action-btn"
            >
              去评价
            </button>
          </div>
        </div>

        <div class="info-card card">
          <h3>温馨提示</h3>
          <ul class="tips-list">
            <li>请在入住当天14:00后办理入住</li>
            <li>请携带有效身份证件办理入住</li>
            <li>如需发票，请在离店时向前台索取</li>
            <li>如有疑问，请联系客服：400-888-8888</li>
          </ul>
        </div>
      </div>
    </div>
  </div>

  <div v-else-if="loading" class="loading-container">
    <div class="spinner"></div>
  </div>

  <div v-else class="not-found">
    <div class="empty-state">
      <div class="empty-state-icon">❌</div>
      <p class="empty-state-text">订单不存在</p>
      <router-link to="/orders" class="btn btn-primary">返回订单列表</router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useOrderStore } from '@/stores/order'
import { useMessageStore } from '@/stores/message'
import type { Order } from '@/types'

const route = useRoute()
const router = useRouter()
const orderStore = useOrderStore()
const messageStore = useMessageStore()

const order = ref<Order | null>(null)
const loading = ref(false)
const showSuccess = ref(false)

const timelineSteps = [
  { key: 'created', title: '订单创建', icon: '📋' },
  { key: 'paid', title: '已支付', icon: '💳' },
  { key: 'confirmed', title: '已确认', icon: '✅' },
  { key: 'checkin', title: '已入住', icon: '🏨' },
  { key: 'checkout', title: '已离店', icon: '👋' }
]

const statusOrder = ['created', 'pending', 'paid', 'confirmed', 'checkin', 'checkout', 'cancelled']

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

function isStepActive(stepKey: string): boolean {
  if (!order.value) return false
  
  const orderStatus = order.value.status
  const currentIndex = statusOrder.indexOf(orderStatus)
  
  const stepStatusMap: Record<string, string[]> = {
    created: ['pending', 'paid', 'confirmed', 'checkin', 'checkout'],
    paid: ['paid', 'confirmed', 'checkin', 'checkout'],
    confirmed: ['confirmed', 'checkin', 'checkout'],
    checkin: ['checkin', 'checkout'],
    checkout: ['checkout']
  }
  
  return stepStatusMap[stepKey]?.includes(orderStatus) || false
}

function getStepTime(stepKey: string): string | null {
  if (!order.value) return null
  
  const timeMap: Record<string, string | undefined> = {
    created: order.value.createdAt,
    paid: order.value.paidAt,
    confirmed: order.value.confirmedAt,
    checkin: order.value.checkinAt,
    checkout: order.value.checkoutAt
  }
  
  const time = timeMap[stepKey]
  if (!time) return null
  
  const date = new Date(time)
  return `${date.getMonth() + 1}/${date.getDate()} ${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`
}

async function handlePay() {
  if (!order.value) return
  
  loading.value = true
  await new Promise(resolve => setTimeout(resolve, 1000))
  
  orderStore.updateOrderStatus(order.value.id, 'paid')
  orderStore.updateOrderStatus(order.value.id, 'confirmed')
  
  messageStore.addMessage({
    userId: order.value.userId,
    type: 'order',
    title: '支付成功',
    content: `您的订单 ${order.value.orderNo} 已支付成功，房间已为您确认。`,
    relatedId: order.value.id
  })
  
  order.value = orderStore.getOrderById(order.value.id) || null
  loading.value = false
}

async function handleCancel() {
  if (!order.value) return
  if (!confirm('确定要取消订单吗？')) return
  
  orderStore.cancelOrder(order.value.id)
  order.value = orderStore.getOrderById(order.value.id) || null
}

function handleContact() {
  alert('客服热线：400-888-8888\n工作时间：9:00-21:00')
}

function handleReview() {
  alert('评价功能开发中...')
}

watch(() => route.params.id, async (id) => {
  if (id) {
    loading.value = true
    await orderStore.fetchOrderById(id as string)
    order.value = orderStore.currentHotel || orderStore.getOrderById(id as string) || null
    loading.value = false
  }
}, { immediate: true })

onMounted(() => {
  if (route.query.success === 'true') {
    showSuccess.value = true
    setTimeout(() => {
      showSuccess.value = false
    }, 5000)
  }
})
</script>

<style scoped>
.breadcrumb {
  padding: 16px 0;
  font-size: 14px;
  color: #6b7280;
}

.breadcrumb a {
  color: #667eea;
  text-decoration: none;
}

.breadcrumb a:hover {
  text-decoration: underline;
}

.breadcrumb span {
  margin: 0 8px;
}

.success-alert {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 20px 24px;
  background: #f0fdf4;
  border: 1px solid #bbf7d0;
  border-radius: 12px;
  margin-bottom: 24px;
}

.success-icon {
  font-size: 32px;
}

.success-content h3 {
  font-size: 16px;
  font-weight: 600;
  color: #166534;
  margin-bottom: 4px;
}

.success-content p {
  font-size: 13px;
  color: #15803d;
}

.detail-content {
  display: grid;
  grid-template-columns: 1fr 320px;
  gap: 32px;
}

.main-section {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.status-card,
.hotel-card,
.price-card,
.action-card,
.info-card {
  padding: 24px;
}

.status-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding-bottom: 20px;
  border-bottom: 1px solid #e5e7eb;
}

.order-no {
  font-size: 14px;
  color: #6b7280;
}

.order-status {
  font-size: 14px;
  font-weight: 500;
  padding: 6px 16px;
  border-radius: 20px;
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

.status-timeline {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 0 20px;
}

.timeline-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  flex: 1;
}

.timeline-dot {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #e5e7eb;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  margin-bottom: 8px;
  z-index: 1;
}

.timeline-dot.active {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.timeline-line {
  position: absolute;
  top: 20px;
  left: 50%;
  width: 100%;
  height: 2px;
  background: #e5e7eb;
  z-index: 0;
}

.timeline-text {
  text-align: center;
}

.timeline-title {
  display: block;
  font-size: 13px;
  font-weight: 500;
  color: #6b7280;
  margin-bottom: 4px;
}

.timeline-item.active .timeline-title {
  color: #1f2937;
}

.timeline-time {
  display: block;
  font-size: 11px;
  color: #9ca3af;
}

.hotel-info {
  display: flex;
  gap: 20px;
  margin-bottom: 20px;
  padding-bottom: 20px;
  border-bottom: 1px solid #f3f4f6;
}

.hotel-image {
  width: 160px;
  height: 120px;
  border-radius: 8px;
  object-fit: cover;
  flex-shrink: 0;
}

.hotel-details {
  flex: 1;
}

.hotel-name {
  font-size: 18px;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 6px;
}

.room-name {
  font-size: 14px;
  color: #6b7280;
  margin-bottom: 12px;
}

.order-dates {
  display: flex;
  align-items: center;
  gap: 12px;
}

.date-range {
  font-size: 14px;
  color: #374151;
}

.nights {
  background: #f0f9ff;
  color: #0369a1;
  padding: 4px 12px;
  border-radius: 4px;
  font-size: 13px;
  font-weight: 500;
}

.room-specs {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px;
  margin-bottom: 20px;
  padding-bottom: 20px;
  border-bottom: 1px solid #f3f4f6;
}

.spec-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.spec-label {
  font-size: 12px;
  color: #9ca3af;
}

.spec-value {
  font-size: 14px;
  font-weight: 500;
  color: #1f2937;
}

.special-requests {
  display: flex;
  gap: 8px;
}

.special-requests .label {
  font-size: 13px;
  color: #9ca3af;
}

.special-requests .content {
  font-size: 13px;
  color: #374151;
}

.price-card h3,
.action-card h3,
.info-card h3 {
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 20px;
  padding-bottom: 12px;
  border-bottom: 1px solid #e5e7eb;
}

.price-items {
  margin-bottom: 16px;
}

.price-item {
  display: flex;
  justify-content: space-between;
  padding: 12px 0;
  border-bottom: 1px solid #f3f4f6;
}

.price-item.discount .price-value {
  color: #16a34a;
}

.price-label {
  font-size: 14px;
  color: #6b7280;
}

.coupon-code {
  color: #667eea;
  margin-left: 4px;
}

.price-value {
  font-size: 14px;
  font-weight: 500;
  color: #1f2937;
}

.price-total {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 0 0;
}

.total-label {
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
}

.total-value {
  font-size: 24px;
  font-weight: 700;
  color: #ef4444;
}

.sidebar {
  align-self: flex-start;
  position: sticky;
  top: 80px;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.action-buttons {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.action-btn {
  width: 100%;
  padding: 12px;
  font-size: 14px;
}

.action-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.tips-list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.tips-list li {
  font-size: 13px;
  color: #6b7280;
  padding: 8px 0;
  padding-left: 16px;
  position: relative;
}

.tips-list li::before {
  content: '•';
  position: absolute;
  left: 0;
  color: #667eea;
}

.loading-container {
  min-height: calc(100vh - 200px);
  display: flex;
  align-items: center;
  justify-content: center;
}

.not-found {
  min-height: calc(100vh - 200px);
  display: flex;
  align-items: center;
  justify-content: center;
}

@media (max-width: 1024px) {
  .detail-content {
    grid-template-columns: 1fr;
  }
  
  .sidebar {
    order: -1;
    position: static;
  }
  
  .status-timeline {
    overflow-x: auto;
    padding-bottom: 16px;
  }
  
  .timeline-item {
    min-width: 80px;
  }
  
  .hotel-info {
    flex-direction: column;
  }
  
  .hotel-image {
    width: 100%;
    height: 200px;
  }
  
  .room-specs {
    grid-template-columns: 1fr;
  }
}
</style>
