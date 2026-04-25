<template>
  <div class="hotel-list-page page-container">
    <div class="list-container">
      <div class="filter-section card">
        <div class="filter-header">
          <h2>筛选条件</h2>
          <button @click="handleClearFilter" class="clear-btn">清除筛选</button>
        </div>
        
        <div class="filter-group">
          <h3 class="filter-title">城市</h3>
          <div class="filter-options">
            <button
              v-for="city in cityList"
              :key="city.code"
              class="filter-option"
              :class="{ active: filter.city === city.code }"
              @click="handleCityChange(city.code)"
            >
              {{ city.name }}
            </button>
          </div>
        </div>

        <div v-if="currentCityDistricts.length > 0" class="filter-group">
          <h3 class="filter-title">区域</h3>
          <div class="filter-options">
            <button
              class="filter-option"
              :class="{ active: !filter.district }"
              @click="handleDistrictChange('')"
            >
              全部
            </button>
            <button
              v-for="district in currentCityDistricts"
              :key="district.code"
              class="filter-option"
              :class="{ active: filter.district === district.code }"
              @click="handleDistrictChange(district.code)"
            >
              {{ district.name }}
            </button>
          </div>
        </div>

        <div class="filter-group">
          <h3 class="filter-title">价格范围</h3>
          <div class="price-range">
            <input
              v-model.number="filter.minPrice"
              type="number"
              class="price-input"
              placeholder="最低"
            />
            <span class="price-separator">-</span>
            <input
              v-model.number="filter.maxPrice"
              type="number"
              class="price-input"
              placeholder="最高"
            />
            <span class="price-unit">元</span>
          </div>
          <div class="quick-prices">
            <button
              v-for="range in priceRanges"
              :key="range.label"
              class="quick-price-btn"
              @click="setPriceRange(range)"
            >
              {{ range.label }}
            </button>
          </div>
        </div>

        <div class="filter-group">
          <h3 class="filter-title">评分</h3>
          <div class="filter-options">
            <button
              class="filter-option"
              :class="{ active: !filter.rating }"
              @click="handleRatingChange(0)"
            >
              全部
            </button>
            <button
              v-for="rating in [4.5, 4.0, 3.5]"
              :key="rating"
              class="filter-option"
              :class="{ active: filter.rating === rating }"
              @click="handleRatingChange(rating)"
            >
              {{ rating }}分以上
            </button>
          </div>
        </div>

        <div class="filter-group">
          <h3 class="filter-title">设施</h3>
          <div class="filter-options">
            <label
              v-for="facility in availableFacilities"
              :key="facility"
              class="filter-checkbox"
            >
              <input
                type="checkbox"
                :checked="selectedFacilities.includes(facility)"
                @change="toggleFacility(facility)"
              />
              <span>{{ facility }}</span>
            </label>
          </div>
        </div>

        <div class="filter-group">
          <h3 class="filter-title">排序方式</h3>
          <div class="filter-options">
            <button
              class="filter-option"
              :class="{ active: !filter.sortBy }"
              @click="handleSortChange('')"
            >
              综合排序
            </button>
            <button
              v-for="sort in sortOptions"
              :key="sort.value"
              class="filter-option"
              :class="{ active: filter.sortBy === sort.value }"
              @click="handleSortChange(sort.value)"
            >
              {{ sort.label }}
            </button>
          </div>
        </div>
      </div>

      <div class="results-section">
        <div class="results-header">
          <h1 class="page-title">
            搜索结果
            <span class="results-count">({{ filteredHotels.length }} 家酒店)</span>
          </h1>
        </div>

        <div v-if="loading" class="loading">
          <div class="spinner"></div>
        </div>

        <template v-else>
          <div v-if="filteredHotels.length > 0" class="hotel-list">
            <div
              v-for="hotel in filteredHotels"
              :key="hotel.id"
              class="hotel-item card"
              @click="navigateToHotel(hotel.id)"
            >
              <div class="hotel-item-image">
                <img :src="hotel.imageUrls[0]" :alt="hotel.name" />
                <button
                  @click.stop="toggleFavorite(hotel)"
                  class="favorite-btn"
                  :class="{ favorited: isFavorited(hotel.id) }"
                >
                  {{ isFavorited(hotel.id) ? '❤️' : '🤍' }}
                </button>
              </div>
              <div class="hotel-item-info">
                <div class="hotel-item-header">
                  <h3 class="hotel-item-name">{{ hotel.name }}</h3>
                  <div class="hotel-item-tags">
                    <span
                      v-for="tag in hotel.tags.slice(0, 3)"
                      :key="tag"
                      class="hotel-item-tag"
                    >
                      {{ tag }}
                    </span>
                  </div>
                </div>
                <div class="hotel-item-location">
                  📍 {{ hotel.city }} {{ hotel.district }} - {{ hotel.address }}
                </div>
                <div class="hotel-item-facilities">
                  <span
                    v-for="facility in hotel.facilities.slice(0, 5)"
                    :key="facility"
                    class="facility-tag"
                  >
                    {{ facility }}
                  </span>
                </div>
                <div class="hotel-item-footer">
                  <div class="hotel-item-rating">
                    <span class="rating-badge">{{ hotel.rating }}</span>
                    <span class="rating-label">非常好</span>
                    <span class="review-count">{{ hotel.reviewCount }} 条评价</span>
                  </div>
                  <div class="hotel-item-price">
                    <span class="price-original" v-if="hotel.originalPrice > hotel.price">
                      ¥{{ hotel.originalPrice }}
                    </span>
                    <span class="price-value">¥{{ hotel.price }}</span>
                    <span class="price-unit">起/晚</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div v-else class="empty-state">
            <div class="empty-state-icon">🏨</div>
            <p class="empty-state-text">暂无符合条件的酒店</p>
            <button @click="handleClearFilter" class="btn btn-primary">
              清除筛选条件
            </button>
          </div>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useHotelStore } from '@/stores/hotel'
import { useFavoriteStore } from '@/stores/favorite'
import type { Hotel, City, SearchFilter } from '@/types'

const route = useRoute()
const router = useRouter()
const hotelStore = useHotelStore()
const favoriteStore = useFavoriteStore()

const cityList = computed<City[]>(() => hotelStore.cityList)
const loading = computed(() => hotelStore.loading)

const filter = ref<SearchFilter>({
  city: '',
  district: '',
  minPrice: undefined,
  maxPrice: undefined,
  rating: undefined,
  sortBy: ''
})

const selectedFacilities = ref<string[]>([])

const availableFacilities = [
  '免费WiFi', '停车场', '健身房', '游泳池', '餐厅',
  '酒吧', 'Spa', '商务中心', '洗衣服务', '24小时前台'
]

const priceRanges = [
  { label: '¥300以下', min: undefined, max: 300 },
  { label: '¥300-500', min: 300, max: 500 },
  { label: '¥500-800', min: 500, max: 800 },
  { label: '¥800-1500', min: 800, max: 1500 },
  { label: '¥1500以上', min: 1500, max: undefined }
]

const sortOptions = [
  { label: '价格从低到高', value: 'price_asc' },
  { label: '价格从高到低', value: 'price_desc' },
  { label: '评分最高', value: 'rating_desc' },
  { label: '评价最多', value: 'review_count_desc' }
]

const currentCityDistricts = computed(() => {
  const city = cityList.value.find(c => c.code === filter.value.city)
  return city?.districts || []
})

const activeFilter = computed<SearchFilter>(() => {
  const f: SearchFilter = { ...filter.value }
  if (selectedFacilities.value.length > 0) {
    f.facilities = selectedFacilities.value
  }
  return f
})

const filteredHotels = computed<Hotel[]>(() => {
  return hotelStore.searchHotels(activeFilter.value)
})

function isFavorited(hotelId: string): boolean {
  return favoriteStore.isFavorite(hotelId)
}

function toggleFavorite(hotel: Hotel) {
  favoriteStore.toggleFavorite(hotel)
}

function navigateToHotel(id: string) {
  router.push(`/hotels/${id}`)
}

function handleCityChange(cityCode: string) {
  filter.value.city = cityCode || ''
  filter.value.district = ''
}

function handleDistrictChange(districtCode: string) {
  filter.value.district = districtCode
}

function handleRatingChange(rating: number) {
  if (rating === 0) {
    filter.value.rating = undefined
  } else {
    filter.value.rating = rating
  }
}

function handleSortChange(sortBy: string) {
  filter.value.sortBy = sortBy || undefined
}

function setPriceRange(range: { min?: number; max?: number }) {
  filter.value.minPrice = range.min
  filter.value.maxPrice = range.max
}

function toggleFacility(facility: string) {
  const index = selectedFacilities.value.indexOf(facility)
  if (index === -1) {
    selectedFacilities.value.push(facility)
  } else {
    selectedFacilities.value.splice(index, 1)
  }
}

function handleClearFilter() {
  filter.value = {
    city: '',
    district: '',
    minPrice: undefined,
    maxPrice: undefined,
    rating: undefined,
    sortBy: ''
  }
  selectedFacilities.value = []
}

watch(() => route.query, (query) => {
  if (query.city) filter.value.city = query.city as string
  if (query.checkInDate) filter.value.checkInDate = query.checkInDate as string
  if (query.checkOutDate) filter.value.checkOutDate = query.checkOutDate as string
}, { immediate: true })

onMounted(() => {
  hotelStore.fetchHotels()
  favoriteStore.fetchFavorites()
})
</script>

<style scoped>
.list-container {
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 24px;
}

.filter-section {
  padding: 24px;
  align-self: flex-start;
  position: sticky;
  top: 80px;
}

.filter-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e5e7eb;
}

.filter-header h2 {
  font-size: 18px;
  font-weight: 600;
  color: #1f2937;
}

.clear-btn {
  background: none;
  border: none;
  color: #667eea;
  font-size: 13px;
  cursor: pointer;
}

.clear-btn:hover {
  text-decoration: underline;
}

.filter-group {
  margin-bottom: 24px;
}

.filter-title {
  font-size: 14px;
  font-weight: 600;
  color: #374151;
  margin-bottom: 12px;
}

.filter-options {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.filter-option {
  padding: 8px 16px;
  border: 1px solid #d1d5db;
  border-radius: 20px;
  background: white;
  font-size: 13px;
  color: #374151;
  cursor: pointer;
  transition: all 0.3s;
}

.filter-option:hover {
  border-color: #667eea;
  color: #667eea;
}

.filter-option.active {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-color: transparent;
  color: white;
}

.filter-checkbox {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 13px;
  color: #374151;
}

.filter-checkbox:hover {
  background: #f9fafb;
}

.filter-checkbox input {
  width: 16px;
  height: 16px;
  cursor: pointer;
}

.price-range {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}

.price-input {
  width: 90px;
  padding: 8px 12px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font-size: 13px;
}

.price-input:focus {
  outline: none;
  border-color: #667eea;
}

.price-separator {
  color: #9ca3af;
}

.price-unit {
  font-size: 13px;
  color: #6b7280;
}

.quick-prices {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.quick-price-btn {
  padding: 6px 12px;
  border: 1px solid #e5e7eb;
  border-radius: 4px;
  background: #f9fafb;
  font-size: 12px;
  color: #6b7280;
  cursor: pointer;
  transition: all 0.3s;
}

.quick-price-btn:hover {
  border-color: #667eea;
  color: #667eea;
}

.results-header {
  margin-bottom: 24px;
}

.results-count {
  font-size: 16px;
  font-weight: 400;
  color: #6b7280;
}

.hotel-list {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.hotel-item {
  display: flex;
  cursor: pointer;
  transition: all 0.3s;
}

.hotel-item:hover {
  transform: translateX(4px);
}

.hotel-item-image {
  position: relative;
  width: 280px;
  height: 200px;
  flex-shrink: 0;
  overflow: hidden;
  border-radius: 12px 0 0 12px;
}

.hotel-item-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s;
}

.hotel-item:hover .hotel-item-image img {
  transform: scale(1.05);
}

.favorite-btn {
  position: absolute;
  top: 12px;
  right: 12px;
  background: rgba(255, 255, 255, 0.9);
  border: none;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  font-size: 16px;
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

.hotel-item-info {
  flex: 1;
  padding: 20px;
  display: flex;
  flex-direction: column;
}

.hotel-item-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
  margin-bottom: 8px;
}

.hotel-item-name {
  font-size: 18px;
  font-weight: 600;
  color: #1f2937;
}

.hotel-item-tags {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}

.hotel-item-tag {
  background: #f0f9ff;
  color: #0369a1;
  padding: 3px 8px;
  border-radius: 4px;
  font-size: 12px;
}

.hotel-item-location {
  font-size: 13px;
  color: #6b7280;
  margin-bottom: 12px;
}

.hotel-item-facilities {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: auto;
}

.facility-tag {
  font-size: 12px;
  color: #9ca3af;
  background: #f9fafb;
  padding: 4px 10px;
  border-radius: 4px;
}

.hotel-item-footer {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid #f3f4f6;
}

.hotel-item-rating {
  display: flex;
  align-items: center;
  gap: 8px;
}

.rating-badge {
  background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%);
  color: white;
  padding: 4px 10px;
  border-radius: 4px;
  font-weight: 600;
  font-size: 14px;
}

.rating-label {
  font-size: 13px;
  color: #b45309;
  font-weight: 500;
}

.review-count {
  font-size: 12px;
  color: #9ca3af;
}

.hotel-item-price {
  display: flex;
  align-items: baseline;
  gap: 4px;
}

.price-original {
  font-size: 14px;
  color: #9ca3af;
  text-decoration: line-through;
}

.price-value {
  font-size: 24px;
  font-weight: 700;
  color: #ef4444;
}

.price-unit {
  font-size: 13px;
  color: #6b7280;
}

@media (max-width: 1024px) {
  .list-container {
    grid-template-columns: 1fr;
  }
  
  .filter-section {
    position: static;
  }
  
  .hotel-item {
    flex-direction: column;
  }
  
  .hotel-item-image {
    width: 100%;
    height: 200px;
    border-radius: 12px 12px 0 0;
  }
}
</style>
