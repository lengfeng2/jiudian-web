<template>
  <div class="hotel-detail-page" v-if="hotel">
    <div class="detail-container page-container">
      <div class="breadcrumb">
        <router-link to="/">首页</router-link>
        <span>›</span>
        <router-link to="/hotels">房源列表</router-link>
        <span>›</span>
        <span>{{ hotel.name }}</span>
      </div>

      <div class="gallery-section">
        <div class="main-image">
          <img :src="hotel.imageUrls[0]" :alt="hotel.name" />
        </div>
        <div class="thumbnails">
          <div
            v-for="(img, index) in hotel.imageUrls"
            :key="index"
            class="thumbnail"
            :class="{ active: currentImageIndex === index }"
            @click="currentImageIndex = index"
          >
            <img :src="img" :alt="`图片${index + 1}`" />
          </div>
        </div>
      </div>

      <div class="info-section">
        <div class="main-info">
          <div class="hotel-header">
            <h1 class="hotel-name">{{ hotel.name }}</h1>
            <button
              @click="toggleFavorite"
              class="favorite-btn"
              :class="{ favorited: isFavorited }"
            >
              <span class="heart-icon">{{ isFavorited ? '❤️' : '🤍' }}</span>
              <span>{{ isFavorited ? '已收藏' : '收藏' }}</span>
            </button>
          </div>

          <div class="hotel-meta">
            <div class="rating-info">
              <span class="rating-score">{{ hotel.rating }}</span>
              <span class="rating-label">非常好</span>
              <span class="review-count">{{ hotel.reviewCount }} 条评价</span>
            </div>
            <div class="location-info">
              📍 {{ hotel.city }} {{ hotel.district }} - {{ hotel.address }}
            </div>
          </div>

          <div class="hotel-tags">
            <span
              v-for="tag in hotel.tags"
              :key="tag"
              class="hotel-tag"
            >
              {{ tag }}
            </span>
          </div>

          <div class="hotel-description">
            <h3>酒店简介</h3>
            <p>{{ hotel.description }}</p>
          </div>

          <div class="policies-section">
            <h3>入住政策</h3>
            <div class="policies-grid">
              <div class="policy-item">
                <span class="policy-label">入住时间</span>
                <span class="policy-value">{{ hotel.policies.checkInTime }} 后</span>
              </div>
              <div class="policy-item">
                <span class="policy-label">离店时间</span>
                <span class="policy-value">{{ hotel.policies.checkOutTime }} 前</span>
              </div>
              <div class="policy-item full-width">
                <span class="policy-label">取消政策</span>
                <span class="policy-value">{{ hotel.policies.cancelPolicy }}</span>
              </div>
            </div>
          </div>
        </div>

        <div class="price-card card">
          <div class="price-display">
            <span class="price-original" v-if="hotel.originalPrice > hotel.price">
              ¥{{ hotel.originalPrice }}
            </span>
            <span class="price-value">¥{{ hotel.price }}</span>
            <span class="price-unit">起/晚</span>
          </div>
          
          <div class="booking-form">
            <div class="form-group">
              <label class="form-label">入住日期</label>
              <input
                v-model="bookingForm.checkInDate"
                type="date"
                class="form-input"
              />
            </div>
            <div class="form-group">
              <label class="form-label">离店日期</label>
              <input
                v-model="bookingForm.checkOutDate"
                type="date"
                class="form-input"
              />
            </div>
            <div class="form-group">
              <label class="form-label">入住人数</label>
              <select v-model.number="bookingForm.guestCount" class="form-input">
                <option :value="1">1人</option>
                <option :value="2">2人</option>
                <option :value="3">3人</option>
                <option :value="4">4人</option>
              </select>
            </div>
            <div class="date-summary" v-if="nightCount > 0">
              共 {{ nightCount }} 晚
            </div>
            <button
              @click="handleBook"
              class="btn btn-primary book-btn"
              :disabled="!canBook"
            >
              立即预订
            </button>
          </div>
        </div>
      </div>

      <section class="rooms-section">
        <h2 class="section-title">房型列表</h2>
        <div class="rooms-list">
          <div
            v-for="room in hotel.roomTypes"
            :key="room.id"
            class="room-card card"
          >
            <div class="room-image">
              <img :src="room.imageUrls[0]" :alt="room.name" />
            </div>
            <div class="room-info">
              <h3 class="room-name">{{ room.name }}</h3>
              <p class="room-desc">{{ room.description }}</p>
              <div class="room-specs">
                <span class="spec-item">面积：{{ room.area }}㎡</span>
                <span class="spec-item">床型：{{ room.bedType }}</span>
                <span class="spec-item">最多入住：{{ room.maxGuests }}人</span>
              </div>
              <div class="room-facilities">
                <h4>房间设施</h4>
                <div class="facility-tags">
                  <span
                    v-for="facility in room.facilities"
                    :key="facility"
                    class="facility-tag"
                  >
                    {{ facility }}
                  </span>
                </div>
              </div>
            </div>
            <div class="room-price">
              <div class="price-info">
                <span class="price-original" v-if="room.originalPrice > room.price">
                  ¥{{ room.originalPrice }}
                </span>
                <span class="price-value">¥{{ room.price }}</span>
                <span class="price-unit">/晚</span>
              </div>
              <div class="stock-info" :class="{ available: room.stock > 0 }">
                {{ room.stock > 0 ? `剩余 ${room.stock} 间` : '暂无房' }}
              </div>
              <button
                @click="selectRoom(room)"
                class="btn btn-primary select-room-btn"
                :disabled="room.stock === 0"
              >
                选择此房型
              </button>
            </div>
          </div>
        </div>
      </section>

      <section class="facilities-section">
        <h2 class="section-title">酒店设施</h2>
        <div class="facilities-grid">
          <div
            v-for="facility in hotel.facilities"
            :key="facility"
            class="facility-item"
          >
            <span class="facility-icon">✅</span>
            <span>{{ facility }}</span>
          </div>
        </div>
      </section>

      <section class="reviews-section">
        <h2 class="section-title">用户评价 ({{ hotelReviews.length }})</h2>
        <div v-if="hotelReviews.length > 0" class="reviews-list">
          <div
            v-for="review in hotelReviews"
            :key="review.id"
            class="review-card card"
          >
            <div class="review-header">
              <img :src="review.userAvatar" :alt="review.userName" class="user-avatar" />
              <div class="user-info">
                <span class="user-name">{{ review.userName }}</span>
                <div class="review-rating">
                  <span class="stars">
                    {{ '★'.repeat(Math.floor(review.rating)) }}{{ '☆'.repeat(5 - Math.floor(review.rating)) }}
                  </span>
                  <span class="rating-value">{{ review.rating }}</span>
                </div>
              </div>
              <span class="review-date">{{ formatDate(review.createdAt) }}</span>
            </div>
            <div class="review-content">
              <p>{{ review.content }}</p>
              <div v-if="review.imageUrls.length > 0" class="review-images">
                <img
                  v-for="(img, index) in review.imageUrls"
                  :key="index"
                  :src="img"
                  alt="评价图片"
                  class="review-image"
                />
              </div>
            </div>
            <div v-if="review.reply" class="review-reply">
              <span class="reply-label">商家回复：</span>
              <p>{{ review.reply.content }}</p>
              <span class="reply-date">{{ formatDate(review.reply.createdAt) }}</span>
            </div>
          </div>
        </div>
        <div v-else class="empty-state">
          <div class="empty-state-icon">💬</div>
          <p class="empty-state-text">暂无评价</p>
        </div>
      </section>
    </div>
  </div>

  <div v-else-if="loading" class="loading-container">
    <div class="spinner"></div>
  </div>

  <div v-else class="not-found page-container">
    <div class="empty-state">
      <div class="empty-state-icon">🏨</div>
      <p class="empty-state-text">酒店不存在</p>
      <router-link to="/hotels" class="btn btn-primary">返回房源列表</router-link>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useHotelStore } from '@/stores/hotel'
import { useFavoriteStore } from '@/stores/favorite'
import { useReviewStore } from '@/stores/review'
import type { Hotel, RoomType, Review } from '@/types'

const route = useRoute()
const router = useRouter()
const hotelStore = useHotelStore()
const favoriteStore = useFavoriteStore()
const reviewStore = useReviewStore()

const hotel = ref<Hotel | null>(null)
const currentImageIndex = ref(0)
const loading = ref(false)

const today = new Date()
const tomorrow = new Date(today)
tomorrow.setDate(tomorrow.getDate() + 1)

const bookingForm = ref({
  checkInDate: today.toISOString().split('T')[0],
  checkOutDate: tomorrow.toISOString().split('T')[0],
  guestCount: 2,
  selectedRoom: null as RoomType | null
})

const isFavorited = computed(() => {
  return hotel.value ? favoriteStore.isFavorite(hotel.value.id) : false
})

const hotelReviews = computed<Review[]>(() => {
  return hotel.value ? reviewStore.getReviewsByHotelId(hotel.value.id) : []
})

const nightCount = computed(() => {
  const checkIn = new Date(bookingForm.value.checkInDate)
  const checkOut = new Date(bookingForm.value.checkOutDate)
  const diff = checkOut.getTime() - checkIn.getTime()
  return diff > 0 ? Math.floor(diff / (1000 * 60 * 60 * 24)) : 0
})

const canBook = computed(() => {
  return nightCount.value > 0 && bookingForm.value.selectedRoom
})

function toggleFavorite() {
  if (hotel.value) {
    favoriteStore.toggleFavorite(hotel.value)
  }
}

function selectRoom(room: RoomType) {
  bookingForm.value.selectedRoom = room
  
  if (!isLoggedIn.value) {
    router.push({
      path: '/login',
      query: { redirect: `/hotels/${route.params.id}` }
    })
    return
  }

  const totalPrice = room.price * nightCount.value

  router.push({
    path: '/booking',
    query: {
      hotelId: hotel.value?.id,
      roomId: room.id,
      checkInDate: bookingForm.value.checkInDate,
      checkOutDate: bookingForm.value.checkOutDate,
      guestCount: bookingForm.value.guestCount,
      totalPrice: totalPrice
    }
  })
}

function handleBook() {
  if (!isLoggedIn.value) {
    router.push({
      path: '/login',
      query: { redirect: `/hotels/${route.params.id}` }
    })
    return
  }

  if (!bookingForm.value.selectedRoom) return

  const totalPrice = bookingForm.value.selectedRoom.price * nightCount.value

  router.push({
    path: '/booking',
    query: {
      hotelId: hotel.value?.id,
      roomId: bookingForm.value.selectedRoom.id,
      checkInDate: bookingForm.value.checkInDate,
      checkOutDate: bookingForm.value.checkOutDate,
      guestCount: bookingForm.value.guestCount,
      totalPrice: totalPrice
    }
  })
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr)
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

const isLoggedIn = computed(() => {
  return localStorage.getItem('token') !== null
})

watch(() => route.params.id, async (id) => {
  if (id) {
    loading.value = true
    await hotelStore.fetchHotelById(id as string)
    hotel.value = hotelStore.currentHotel
    loading.value = false
  }
}, { immediate: true })

onMounted(() => {
  favoriteStore.fetchFavorites()
  reviewStore.fetchReviews()
})
</script>

<style scoped>
.hotel-detail-page {
  min-height: 100%;
}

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

.gallery-section {
  display: grid;
  grid-template-columns: 1fr 200px;
  gap: 16px;
  margin-bottom: 24px;
}

.main-image {
  height: 480px;
  border-radius: 12px;
  overflow: hidden;
}

.main-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.thumbnails {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.thumbnail {
  height: calc((480px - 24px) / 3);
  border-radius: 8px;
  overflow: hidden;
  cursor: pointer;
  opacity: 0.6;
  transition: all 0.3s;
}

.thumbnail:hover,
.thumbnail.active {
  opacity: 1;
}

.thumbnail img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.info-section {
  display: grid;
  grid-template-columns: 1fr 340px;
  gap: 32px;
  margin-bottom: 48px;
}

.hotel-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 16px;
}

.hotel-name {
  font-size: 28px;
  font-weight: 600;
  color: #1f2937;
}

.favorite-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  background: white;
  font-size: 14px;
  cursor: pointer;
  transition: all 0.3s;
}

.favorite-btn:hover {
  border-color: #ef4444;
}

.favorite-btn.favorited {
  background: #fef2f2;
  border-color: #fecaca;
}

.heart-icon {
  font-size: 18px;
}

.hotel-meta {
  margin-bottom: 16px;
}

.rating-info {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}

.rating-score {
  background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%);
  color: white;
  padding: 4px 10px;
  border-radius: 4px;
  font-weight: 600;
  font-size: 14px;
}

.rating-label {
  font-size: 14px;
  color: #b45309;
  font-weight: 500;
}

.review-count {
  font-size: 13px;
  color: #9ca3af;
}

.location-info {
  font-size: 14px;
  color: #6b7280;
}

.hotel-tags {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 24px;
}

.hotel-tag {
  background: #f0f9ff;
  color: #0369a1;
  padding: 6px 14px;
  border-radius: 4px;
  font-size: 13px;
}

.hotel-description,
.policies-section {
  margin-bottom: 24px;
}

.hotel-description h3,
.policies-section h3 {
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 12px;
}

.hotel-description p {
  font-size: 14px;
  line-height: 1.8;
  color: #4b5563;
}

.policies-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.policy-item.full-width {
  grid-column: span 2;
}

.policy-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.policy-label {
  font-size: 13px;
  color: #9ca3af;
}

.policy-value {
  font-size: 14px;
  color: #374151;
  font-weight: 500;
}

.price-card {
  padding: 24px;
  align-self: flex-start;
  position: sticky;
  top: 80px;
}

.price-display {
  text-align: center;
  padding-bottom: 20px;
  margin-bottom: 20px;
  border-bottom: 1px solid #e5e7eb;
}

.price-original {
  font-size: 14px;
  color: #9ca3af;
  text-decoration: line-through;
  margin-right: 8px;
}

.price-value {
  font-size: 32px;
  font-weight: 700;
  color: #ef4444;
}

.price-unit {
  font-size: 14px;
  color: #6b7280;
}

.date-summary {
  text-align: center;
  padding: 12px;
  background: #f9fafb;
  border-radius: 8px;
  font-size: 14px;
  color: #374151;
  margin-bottom: 16px;
}

.book-btn {
  width: 100%;
  padding: 14px;
  font-size: 16px;
}

.book-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.section-title {
  font-size: 20px;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 24px;
  padding-bottom: 12px;
  border-bottom: 1px solid #e5e7eb;
}

.rooms-section,
.facilities-section,
.reviews-section {
  margin-bottom: 48px;
}

.rooms-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.room-card {
  display: grid;
  grid-template-columns: 240px 1fr 200px;
  gap: 24px;
  padding: 20px;
}

.room-image {
  height: 160px;
  border-radius: 8px;
  overflow: hidden;
}

.room-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.room-name {
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 8px;
}

.room-desc {
  font-size: 13px;
  color: #6b7280;
  margin-bottom: 12px;
  line-height: 1.6;
}

.room-specs {
  display: flex;
  gap: 16px;
  margin-bottom: 16px;
}

.spec-item {
  font-size: 13px;
  color: #4b5563;
}

.room-facilities h4 {
  font-size: 13px;
  font-weight: 600;
  color: #374151;
  margin-bottom: 8px;
}

.facility-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.facility-tag {
  font-size: 12px;
  color: #6b7280;
  background: #f9fafb;
  padding: 4px 10px;
  border-radius: 4px;
}

.room-price {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  justify-content: center;
}

.price-info {
  margin-bottom: 8px;
}

.stock-info {
  font-size: 13px;
  color: #9ca3af;
  margin-bottom: 16px;
}

.stock-info.available {
  color: #16a34a;
}

.select-room-btn {
  width: 100%;
  padding: 10px 20px;
}

.select-room-btn:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.facilities-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 16px;
}

.facility-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 16px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.facility-icon {
  font-size: 20px;
}

.reviews-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.review-card {
  padding: 24px;
}

.review-header {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 16px;
}

.user-avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  object-fit: cover;
}

.user-info {
  flex: 1;
}

.user-name {
  font-size: 14px;
  font-weight: 600;
  color: #1f2937;
  display: block;
  margin-bottom: 4px;
}

.review-rating {
  display: flex;
  align-items: center;
  gap: 8px;
}

.stars {
  color: #fbbf24;
}

.rating-value {
  font-size: 13px;
  color: #6b7280;
}

.review-date {
  font-size: 13px;
  color: #9ca3af;
}

.review-content {
  margin-bottom: 16px;
}

.review-content p {
  font-size: 14px;
  line-height: 1.8;
  color: #4b5563;
}

.review-images {
  display: flex;
  gap: 12px;
  margin-top: 12px;
}

.review-image {
  width: 100px;
  height: 100px;
  border-radius: 8px;
  object-fit: cover;
}

.review-reply {
  background: #f9fafb;
  padding: 16px;
  border-radius: 8px;
  border-left: 3px solid #667eea;
}

.reply-label {
  font-size: 13px;
  font-weight: 600;
  color: #667eea;
}

.review-reply p {
  font-size: 14px;
  color: #4b5563;
  margin: 8px 0;
  line-height: 1.8;
}

.reply-date {
  font-size: 12px;
  color: #9ca3af;
}

.loading-container {
  min-height: calc(100vh - 130px);
  display: flex;
  align-items: center;
  justify-content: center;
}

.not-found {
  min-height: calc(100vh - 130px);
  display: flex;
  align-items: center;
  justify-content: center;
}

@media (max-width: 1024px) {
  .gallery-section {
    grid-template-columns: 1fr;
  }
  
  .thumbnails {
    flex-direction: row;
    overflow-x: auto;
  }
  
  .thumbnail {
    width: 120px;
    height: 80px;
    flex-shrink: 0;
  }
  
  .info-section {
    grid-template-columns: 1fr;
  }
  
  .price-card {
    position: static;
  }
  
  .room-card {
    grid-template-columns: 1fr;
  }
  
  .room-price {
    align-items: flex-start;
  }
}
</style>
