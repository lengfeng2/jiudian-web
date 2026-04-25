<template>
  <div class="booking-page page-container">
    <div v-if="hotel && room" class="booking-container">
      <div class="booking-header">
        <h1 class="page-title">预订确认</h1>
      </div>

      <div class="booking-content">
        <div class="booking-form-section">
          <div class="booking-info card">
            <h2>入住信息</h2>
            <div class="hotel-summary">
              <img :src="hotel.imageUrls[0]" :alt="hotel.name" class="hotel-thumb" />
              <div class="hotel-info">
                <h3 class="hotel-name">{{ hotel.name }}</h3>
                <p class="room-name">{{ room.name }}</p>
                <p class="location">📍 {{ hotel.district }} - {{ hotel.address }}</p>
              </div>
            </div>
          </div>

          <div class="dates-info card">
            <h2>入住日期</h2>
            <div class="dates-display">
              <div class="date-item">
                <span class="date-label">入住日期</span>
                <span class="date-value">{{ checkInDate }}</span>
              </div>
              <div class="date-separator">›</div>
              <div class="date-item">
                <span class="date-label">离店日期</span>
                <span class="date-value">{{ checkOutDate }}</span>
              </div>
              <div class="nights-count">
                共 <span class="count">{{ nightCount }}</span> 晚
              </div>
            </div>
          </div>

          <div class="guest-form card">
            <h2>入住人信息</h2>
            <form @submit.prevent="handleSubmit">
              <div class="form-row">
                <div class="form-group">
                  <label class="form-label">姓名 <span class="required">*</span></label>
                  <input
                    v-model="guestForm.contactName"
                    type="text"
                    class="form-input"
                    placeholder="请输入入住人姓名"
                    required
                  />
                </div>
                <div class="form-group">
                  <label class="form-label">手机号 <span class="required">*</span></label>
                  <input
                    v-model="guestForm.contactPhone"
                    type="tel"
                    class="form-input"
                    placeholder="请输入手机号"
                    required
                    pattern="[0-9]{11}"
                  />
                </div>
              </div>
              <div class="form-group">
                <label class="form-label">入住人数</label>
                <select v-model.number="guestForm.guestCount" class="form-input">
                  <option :value="1">1人</option>
                  <option :value="2">2人</option>
                  <option :value="3">3人</option>
                  <option :value="4">4人</option>
                </select>
              </div>
              <div class="form-group">
                <label class="form-label">特殊要求</label>
                <textarea
                  v-model="guestForm.specialRequests"
                  class="form-input"
                  placeholder="请输入特殊要求（选填）"
                  rows="3"
                ></textarea>
              </div>
            </form>
          </div>

          <div class="coupon-section card">
            <h2>优惠券</h2>
            <div class="coupon-input">
              <select
                v-model="selectedCouponId"
                class="form-input"
                @change="applyCoupon"
              >
                <option value="">不使用优惠券</option>
                <option
                  v-for="coupon in availableCoupons"
                  :key="coupon.id"
                  :value="coupon.id"
                  :disabled="!canUseCoupon(coupon)"
                >
                  {{ coupon.name }} - {{ coupon.type === 'fixed' ? `减¥${coupon.value}` : `${100 - coupon.value}折` }}
                  {{ !canUseCoupon(coupon) ? '(不满足使用条件)' : '' }}
                </option>
              </select>
            </div>
            <div v-if="selectedCoupon" class="selected-coupon">
              <div class="coupon-badge">
                <span class="coupon-value">
                  {{ selectedCoupon.type === 'fixed' ? '¥' + selectedCoupon.value : (100 - selectedCoupon.value) + '折' }}
                </span>
                <span class="coupon-name">{{ selectedCoupon.name }}</span>
              </div>
              <p class="coupon-desc">{{ selectedCoupon.description }}</p>
            </div>
          </div>
        </div>

        <div class="price-summary-section">
          <div class="price-card card">
            <h3>订单摘要</h3>
            <div class="price-items">
              <div class="price-item">
                <span class="price-label">{{ room.name }} × {{ nightCount }}晚</span>
                <span class="price-value">¥{{ room.price * nightCount }}</span>
              </div>
              <div v-if="discountAmount > 0" class="price-item discount">
                <span class="price-label">优惠券优惠</span>
                <span class="price-value">-¥{{ discountAmount }}</span>
              </div>
              <div class="price-total">
                <span class="total-label">总计</span>
                <span class="total-value">¥{{ totalPrice }}</span>
              </div>
            </div>
            <button
              @click="handleSubmit"
              class="btn btn-primary submit-btn"
              :disabled="loading || !isFormValid"
            >
              {{ loading ? '提交中...' : `确认支付 ¥${totalPrice}` }}
            </button>
            <p class="agreement">
              点击"确认支付"即表示您同意我们的<a href="#">服务条款</a>和<a href="#">隐私政策</a>
            </p>
          </div>
        </div>
      </div>
    </div>

    <div v-else class="not-found">
      <div class="empty-state">
        <div class="empty-state-icon">❌</div>
        <p class="empty-state-text">预订信息无效</p>
        <router-link to="/hotels" class="btn btn-primary">返回房源列表</router-link>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useHotelStore } from '@/stores/hotel'
import { useOrderStore } from '@/stores/order'
import { useCouponStore } from '@/stores/coupon'
import { useMessageStore } from '@/stores/message'
import { useUserStore } from '@/stores/user'
import type { Hotel, RoomType, Coupon } from '@/types'

const route = useRoute()
const router = useRouter()
const hotelStore = useHotelStore()
const orderStore = useOrderStore()
const couponStore = useCouponStore()
const messageStore = useMessageStore()
const userStore = useUserStore()

const hotel = ref<Hotel | null>(null)
const room = ref<RoomType | null>(null)
const checkInDate = ref('')
const checkOutDate = ref('')
const loading = ref(false)
const selectedCouponId = ref('')
const selectedCoupon = ref<Coupon | null>(null)

const guestForm = ref({
  contactName: '',
  contactPhone: '',
  guestCount: 2,
  specialRequests: ''
})

const nightCount = computed(() => {
  const checkIn = new Date(checkInDate.value)
  const checkOut = new Date(checkOutDate.value)
  const diff = checkOut.getTime() - checkIn.getTime()
  return diff > 0 ? Math.floor(diff / (1000 * 60 * 60 * 24)) : 0
})

const availableCoupons = computed(() => couponStore.activeCoupons)

const discountAmount = computed(() => {
  if (!selectedCoupon.value || !room.value) return 0
  const total = room.value.price * nightCount.value
  return couponStore.calculateDiscount(selectedCoupon.value, total)
})

const totalPrice = computed(() => {
  if (!room.value) return 0
  return room.value.price * nightCount.value - discountAmount.value
})

const isFormValid = computed(() => {
  return guestForm.value.contactName.trim() !== '' &&
         guestForm.value.contactPhone.trim() !== '' &&
         nightCount.value > 0
})

function canUseCoupon(coupon: Coupon): boolean {
  if (!room.value) return false
  const total = room.value.price * nightCount.value
  return couponStore.canUseCoupon(coupon, total)
}

function applyCoupon() {
  if (selectedCouponId.value) {
    selectedCoupon.value = couponStore.getCouponById(selectedCouponId.value) || null
  } else {
    selectedCoupon.value = null
  }
}

async function handleSubmit() {
  if (!isFormValid.value || !hotel.value || !room.value) return

  loading.value = true

  await new Promise(resolve => setTimeout(resolve, 1000))

  const order = orderStore.createOrder({
    userId: userStore.user?.id || '',
    hotelId: hotel.value.id,
    hotelName: hotel.value.name,
    hotelImage: hotel.value.imageUrls[0],
    roomTypeId: room.value.id,
    roomTypeName: room.value.name,
    checkInDate: checkInDate.value,
    checkOutDate: checkOutDate.value,
    nightCount: nightCount.value,
    guestCount: guestForm.value.guestCount,
    pricePerNight: room.value.price,
    totalPrice: totalPrice.value,
    discountAmount: discountAmount.value,
    couponId: selectedCoupon.value?.id,
    couponCode: selectedCoupon.value?.code,
    contactName: guestForm.value.contactName,
    contactPhone: guestForm.value.contactPhone,
    specialRequests: guestForm.value.specialRequests
  })

  if (selectedCoupon.value) {
    couponStore.useCoupon(selectedCoupon.value.id)
  }

  messageStore.addMessage({
    userId: userStore.user?.id || '',
    type: 'order',
    title: '订单创建成功',
    content: `您的订单 ${order.orderNo} 已创建成功。预订${hotel.value.name}${room.value.name}，入住时间：${checkInDate.value}，离店时间：${checkOutDate.value}。`,
    relatedId: order.id
  })

  loading.value = false

  router.push(`/orders/${order.id}?success=true`)
}

watch(() => route.query, (query) => {
  const hotelId = query.hotelId as string
  const roomId = query.roomId as string

  if (hotelId && roomId) {
    hotel.value = hotelStore.getHotelById(hotelId)
    room.value = hotelStore.getRoomById(hotelId, roomId)
  }

  if (query.checkInDate) checkInDate.value = query.checkInDate as string
  if (query.checkOutDate) checkOutDate.value = query.checkOutDate as string
  if (query.guestCount) guestForm.value.guestCount = parseInt(query.guestCount as string) || 2
}, { immediate: true })

onMounted(() => {
  couponStore.fetchCoupons()
  
  if (userStore.user) {
    guestForm.value.contactName = userStore.user.nickname || userStore.user.username
    guestForm.value.contactPhone = userStore.user.phone
  }
})
</script>

<style scoped>
.booking-container {
  max-width: 1200px;
  margin: 0 auto;
}

.booking-content {
  display: grid;
  grid-template-columns: 1fr 340px;
  gap: 32px;
}

.booking-form-section {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.booking-info,
.dates-info,
.guest-form,
.coupon-section {
  padding: 24px;
}

.booking-info h2,
.dates-info h2,
.guest-form h2,
.coupon-section h2,
.price-card h3 {
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 20px;
  padding-bottom: 12px;
  border-bottom: 1px solid #e5e7eb;
}

.hotel-summary {
  display: flex;
  gap: 16px;
}

.hotel-thumb {
  width: 120px;
  height: 90px;
  border-radius: 8px;
  object-fit: cover;
}

.hotel-info {
  flex: 1;
}

.hotel-name {
  font-size: 15px;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 4px;
}

.room-name {
  font-size: 13px;
  color: #6b7280;
  margin-bottom: 8px;
}

.location {
  font-size: 12px;
  color: #9ca3af;
}

.dates-display {
  display: flex;
  align-items: center;
  gap: 16px;
}

.date-item {
  background: #f9fafb;
  padding: 16px 24px;
  border-radius: 8px;
  text-align: center;
}

.date-label {
  display: block;
  font-size: 12px;
  color: #9ca3af;
  margin-bottom: 4px;
}

.date-value {
  font-size: 15px;
  font-weight: 600;
  color: #1f2937;
}

.date-separator {
  font-size: 20px;
  color: #d1d5db;
}

.nights-count {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 13px;
  margin-left: auto;
}

.nights-count .count {
  font-weight: 600;
  font-size: 16px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.required {
  color: #ef4444;
}

.form-input {
  width: 100%;
}

textarea.form-input {
  resize: vertical;
}

.coupon-input {
  margin-bottom: 16px;
}

.selected-coupon {
  background: #f0f9ff;
  padding: 16px;
  border-radius: 8px;
  border-left: 3px solid #667eea;
}

.coupon-badge {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 8px;
}

.coupon-value {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 4px 12px;
  border-radius: 4px;
  font-weight: 600;
}

.coupon-name {
  font-size: 14px;
  font-weight: 500;
  color: #1f2937;
}

.coupon-desc {
  font-size: 12px;
  color: #6b7280;
}

.price-summary-section {
  align-self: flex-start;
  position: sticky;
  top: 80px;
}

.price-card {
  padding: 24px;
}

.price-items {
  margin-bottom: 20px;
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

.price-value {
  font-size: 14px;
  font-weight: 500;
  color: #1f2937;
}

.price-total {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 0;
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

.submit-btn {
  width: 100%;
  padding: 14px;
  font-size: 16px;
  margin-bottom: 16px;
}

.submit-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.agreement {
  font-size: 12px;
  color: #9ca3af;
  text-align: center;
}

.agreement a {
  color: #667eea;
  text-decoration: none;
}

.agreement a:hover {
  text-decoration: underline;
}

.not-found {
  min-height: calc(100vh - 200px);
  display: flex;
  align-items: center;
  justify-content: center;
}

@media (max-width: 1024px) {
  .booking-content {
    grid-template-columns: 1fr;
  }
  
  .price-summary-section {
    order: -1;
    position: static;
  }
  
  .form-row {
    grid-template-columns: 1fr;
  }
  
  .dates-display {
    flex-wrap: wrap;
  }
  
  .nights-count {
    margin-left: 0;
    width: 100%;
    text-align: center;
  }
}
</style>
