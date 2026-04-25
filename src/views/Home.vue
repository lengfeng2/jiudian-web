<template>
  <div class="home-page">
    <div class="search-section">
      <div class="search-container">
        <h1 class="search-title">寻找您的完美住宿</h1>
        <p class="search-subtitle">探索精选民宿酒店，享受舒适体验</p>
        <div class="search-bar">
          <div class="search-input-group">
            <label class="search-label">目的地</label>
            <select v-model="searchForm.city" class="search-select">
              <option value="">选择城市</option>
              <option v-for="city in cityList" :key="city.code" :value="city.code">
                {{ city.name }}
              </option>
            </select>
          </div>
          <div class="search-input-group">
            <label class="search-label">入住日期</label>
            <input
              v-model="searchForm.checkInDate"
              type="date"
              class="search-input"
            />
          </div>
          <div class="search-input-group">
            <label class="search-label">离店日期</label>
            <input
              v-model="searchForm.checkOutDate"
              type="date"
              class="search-input"
            />
          </div>
          <button @click="handleSearch" class="search-btn">
            🔍 搜索
          </button>
        </div>
      </div>
    </div>

    <div class="banner-section">
      <div class="banner-container" @mouseenter="pauseAutoPlay" @mouseleave="resumeAutoPlay">
        <div class="banner-wrapper" :style="{ transform: `translateX(-${currentBanner * 100}%)` }">
          <div
            v-for="banner in activeBanners"
            :key="banner.id"
            class="banner-slide"
          >
            <img :src="banner.imageUrl" :alt="banner.title" class="banner-image" />
            <div class="banner-overlay">
              <div class="banner-content">
                <h2 class="banner-title">{{ banner.title }}</h2>
                <button @click="navigateTo(banner.linkUrl)" class="banner-btn">
                  立即查看
                </button>
              </div>
            </div>
          </div>
        </div>
        <button @click="prevBanner" class="banner-nav prev">‹</button>
        <button @click="nextBanner" class="banner-nav next">›</button>
        <div class="banner-dots">
          <span
            v-for="(banner, index) in activeBanners"
            :key="banner.id"
            class="banner-dot"
            :class="{ active: currentBanner === index }"
            @click="goToBanner(index)"
          ></span>
        </div>
      </div>
    </div>

    <div class="page-container">
      <section class="hot-section">
        <div class="section-header">
          <h2 class="section-title">🔥 热门推荐</h2>
          <p class="section-desc">精选热门酒店，不容错过</p>
        </div>
        <div class="hotel-grid">
          <div
            v-for="hotel in hotHotels"
            :key="hotel.id"
            class="hotel-card card"
            @click="navigateToHotel(hotel.id)"
          >
            <div class="hotel-image-wrapper">
              <img :src="hotel.imageUrls[0]" :alt="hotel.name" class="hotel-image" />
              <div class="hotel-tags">
                <span
                  v-for="tag in hotel.tags.slice(0, 2)"
                  :key="tag"
                  class="hotel-tag"
                >
                  {{ tag }}
                </span>
              </div>
              <button
                @click.stop="toggleFavorite(hotel)"
                class="favorite-btn"
                :class="{ favorited: isFavorited(hotel.id) }"
              >
                {{ isFavorited(hotel.id) ? '❤️' : '🤍' }}
              </button>
            </div>
            <div class="hotel-info">
              <h3 class="hotel-name">{{ hotel.name }}</h3>
              <div class="hotel-location">
                📍 {{ hotel.city }} {{ hotel.district }}
              </div>
              <div class="hotel-rating">
                <span class="rating-score">{{ hotel.rating }}</span>
                <span class="rating-stars">
                  ⭐ {{ '★'.repeat(Math.floor(hotel.rating)) }}{{ '☆'.repeat(5 - Math.floor(hotel.rating)) }}
                </span>
                <span class="review-count">{{ hotel.reviewCount }} 条评价</span>
              </div>
              <div class="hotel-price">
                <span class="price-unit">¥</span>
                <span class="price-value">{{ hotel.price }}</span>
                <span class="price-unit">起/晚</span>
                <span v-if="hotel.originalPrice > hotel.price" class="original-price">
                  ¥{{ hotel.originalPrice }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="recommended-section">
        <div class="section-header">
          <h2 class="section-title">✨ 精选推荐</h2>
          <p class="section-desc">为您精心挑选的优质住宿</p>
        </div>
        <div class="hotel-grid">
          <div
            v-for="hotel in recommendedHotels"
            :key="hotel.id"
            class="hotel-card card"
            @click="navigateToHotel(hotel.id)"
          >
            <div class="hotel-image-wrapper">
              <img :src="hotel.imageUrls[0]" :alt="hotel.name" class="hotel-image" />
              <div class="hotel-tags">
                <span
                  v-for="tag in hotel.tags.slice(0, 2)"
                  :key="tag"
                  class="hotel-tag"
                >
                  {{ tag }}
                </span>
              </div>
              <button
                @click.stop="toggleFavorite(hotel)"
                class="favorite-btn"
                :class="{ favorited: isFavorited(hotel.id) }"
              >
                {{ isFavorited(hotel.id) ? '❤️' : '🤍' }}
              </button>
            </div>
            <div class="hotel-info">
              <h3 class="hotel-name">{{ hotel.name }}</h3>
              <div class="hotel-location">
                📍 {{ hotel.city }} {{ hotel.district }}
              </div>
              <div class="hotel-rating">
                <span class="rating-score">{{ hotel.rating }}</span>
                <span class="review-count">{{ hotel.reviewCount }} 条评价</span>
              </div>
              <div class="hotel-price">
                <span class="price-unit">¥</span>
                <span class="price-value">{{ hotel.price }}</span>
                <span class="price-unit">起/晚</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="features-section">
        <div class="features-grid">
          <div class="feature-item">
            <div class="feature-icon">🏷️</div>
            <h3>超值优惠</h3>
            <p>天天特惠，会员专享折扣</p>
          </div>
          <div class="feature-item">
            <div class="feature-icon">✅</div>
            <h3>即时确认</h3>
            <p>预订即确认，出行无忧</p>
          </div>
          <div class="feature-item">
            <div class="feature-icon">🔒</div>
            <h3>安全支付</h3>
            <p>多种支付方式，安全保障</p>
          </div>
          <div class="feature-item">
            <div class="feature-icon">💬</div>
            <h3>真实评价</h3>
            <p>住客真实评价，放心选择</p>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useHotelStore } from '@/stores/hotel'
import { useFavoriteStore } from '@/stores/favorite'
import type { Hotel, City, Banner } from '@/types'

const router = useRouter()
const hotelStore = useHotelStore()
const favoriteStore = useFavoriteStore()

const hotHotels = computed(() => hotelStore.hotHotels)
const recommendedHotels = computed(() => hotelStore.recommendedHotels)
const cityList = computed<City[]>(() => hotelStore.cityList)
const activeBanners = computed<Banner[]>(() => hotelStore.bannerList.filter(b => b.isActive))

const currentBanner = ref(0)
let autoPlayInterval: number | null = null

const today = new Date()
const tomorrow = new Date(today)
tomorrow.setDate(tomorrow.getDate() + 1)

const searchForm = ref({
  city: '',
  checkInDate: today.toISOString().split('T')[0],
  checkOutDate: tomorrow.toISOString().split('T')[0]
})

function isFavorited(hotelId: string): boolean {
  return favoriteStore.isFavorite(hotelId)
}

function toggleFavorite(hotel: Hotel) {
  favoriteStore.toggleFavorite(hotel)
}

function handleSearch() {
  const params: Record<string, string> = {}
  if (searchForm.value.city) params.city = searchForm.value.city
  if (searchForm.value.checkInDate) params.checkInDate = searchForm.value.checkInDate
  if (searchForm.value.checkOutDate) params.checkOutDate = searchForm.value.checkOutDate
  
  router.push({
    path: '/hotels',
    query: params
  })
}

function navigateToHotel(id: string) {
  router.push(`/hotels/${id}`)
}

function navigateTo(url: string) {
  router.push(url)
}

function nextBanner() {
  currentBanner.value = (currentBanner.value + 1) % activeBanners.value.length
}

function prevBanner() {
  currentBanner.value = (currentBanner.value - 1 + activeBanners.value.length) % activeBanners.value.length
}

function goToBanner(index: number) {
  currentBanner.value = index
}

function pauseAutoPlay() {
  if (autoPlayInterval) {
    clearInterval(autoPlayInterval)
    autoPlayInterval = null
  }
}

function resumeAutoPlay() {
  startAutoPlay()
}

function startAutoPlay() {
  pauseAutoPlay()
  autoPlayInterval = window.setInterval(() => {
    nextBanner()
  }, 5000)
}

onMounted(() => {
  hotelStore.fetchHotels()
  favoriteStore.fetchFavorites()
  startAutoPlay()
})

onUnmounted(() => {
  pauseAutoPlay()
})
</script>

<style scoped>
.home-page {
  min-height: 100%;
}

.search-section {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 60px 20px;
  text-align: center;
}

.search-container {
  max-width: 1000px;
  margin: 0 auto;
}

.search-title {
  font-size: 36px;
  color: white;
  margin-bottom: 12px;
  font-weight: 600;
}

.search-subtitle {
  color: rgba(255, 255, 255, 0.9);
  margin-bottom: 32px;
  font-size: 16px;
}

.search-bar {
  background: white;
  border-radius: 12px;
  padding: 24px;
  display: flex;
  gap: 16px;
  align-items: flex-end;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
}

.search-input-group {
  flex: 1;
  text-align: left;
}

.search-label {
  display: block;
  font-size: 12px;
  color: #6b7280;
  margin-bottom: 6px;
  font-weight: 500;
}

.search-select,
.search-input {
  width: 100%;
  padding: 12px 16px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  font-size: 15px;
  background: white;
}

.search-select:focus,
.search-input:focus {
  outline: none;
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.search-btn {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  padding: 12px 32px;
  border-radius: 8px;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s;
}

.search-btn:hover {
  opacity: 0.9;
  transform: translateY(-1px);
}

.banner-section {
  max-width: 1400px;
  margin: 32px auto;
  padding: 0 20px;
}

.banner-container {
  position: relative;
  border-radius: 16px;
  overflow: hidden;
  height: 360px;
}

.banner-wrapper {
  display: flex;
  height: 100%;
  transition: transform 0.5s ease;
}

.banner-slide {
  min-width: 100%;
  height: 100%;
  position: relative;
}

.banner-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.banner-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(0, 0, 0, 0.6), transparent 50%);
  display: flex;
  align-items: flex-end;
}

.banner-content {
  padding: 40px;
}

.banner-title {
  font-size: 32px;
  color: white;
  margin-bottom: 16px;
  font-weight: 600;
}

.banner-btn {
  background: white;
  color: #667eea;
  border: none;
  padding: 12px 32px;
  border-radius: 8px;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s;
}

.banner-btn:hover {
  background: #f0f9ff;
}

.banner-nav {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.9);
  border: none;
  font-size: 24px;
  cursor: pointer;
  transition: all 0.3s;
  color: #374151;
}

.banner-nav:hover {
  background: white;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.banner-nav.prev {
  left: 16px;
}

.banner-nav.next {
  right: 16px;
}

.banner-dots {
  position: absolute;
  bottom: 16px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 8px;
}

.banner-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.5);
  cursor: pointer;
  transition: all 0.3s;
}

.banner-dot.active {
  width: 32px;
  border-radius: 5px;
  background: white;
}

.section-header {
  margin-bottom: 24px;
}

.section-title {
  font-size: 24px;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 8px;
}

.section-desc {
  color: #6b7280;
  font-size: 14px;
}

.hotel-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 24px;
}

.hotel-card {
  cursor: pointer;
  transition: all 0.3s;
}

.hotel-card:hover {
  transform: translateY(-4px);
}

.hotel-image-wrapper {
  position: relative;
  height: 180px;
  overflow: hidden;
}

.hotel-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s;
}

.hotel-card:hover .hotel-image {
  transform: scale(1.05);
}

.hotel-tags {
  position: absolute;
  top: 12px;
  left: 12px;
  display: flex;
  gap: 8px;
}

.hotel-tag {
  background: rgba(0, 0, 0, 0.6);
  color: white;
  padding: 4px 10px;
  border-radius: 4px;
  font-size: 12px;
}

.favorite-btn {
  position: absolute;
  top: 12px;
  right: 12px;
  background: rgba(255, 255, 255, 0.9);
  border: none;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  font-size: 18px;
  cursor: pointer;
  transition: all 0.3s;
}

.favorite-btn:hover {
  background: white;
  transform: scale(1.1);
}

.favorite-btn.favorited {
  background: #fef2f2;
}

.hotel-info {
  padding: 16px;
}

.hotel-name {
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 8px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.hotel-location {
  font-size: 13px;
  color: #6b7280;
  margin-bottom: 8px;
}

.hotel-rating {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}

.rating-score {
  background: #fef3c7;
  color: #b45309;
  padding: 2px 8px;
  border-radius: 4px;
  font-weight: 600;
  font-size: 13px;
}

.rating-stars {
  color: #fbbf24;
  font-size: 12px;
}

.review-count {
  font-size: 12px;
  color: #9ca3af;
}

.hotel-price {
  display: flex;
  align-items: baseline;
  gap: 4px;
}

.price-unit {
  font-size: 12px;
  color: #ef4444;
}

.price-value {
  font-size: 20px;
  font-weight: 700;
  color: #ef4444;
}

.original-price {
  font-size: 12px;
  color: #9ca3af;
  text-decoration: line-through;
  margin-left: 8px;
}

.features-section {
  margin: 48px 0;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 32px;
}

.feature-item {
  text-align: center;
  padding: 32px 24px;
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  transition: all 0.3s;
}

.feature-item:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
}

.feature-icon {
  font-size: 40px;
  margin-bottom: 16px;
}

.feature-item h3 {
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 8px;
}

.feature-item p {
  font-size: 13px;
  color: #6b7280;
}

.hot-section,
.recommended-section {
  margin-bottom: 48px;
}

@media (max-width: 768px) {
  .search-bar {
    flex-direction: column;
  }
  
  .search-input-group {
    width: 100%;
  }
  
  .search-btn {
    width: 100%;
  }
  
  .banner-container {
    height: 240px;
  }
  
  .banner-title {
    font-size: 24px;
  }
  
  .features-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 16px;
  }
}
</style>
