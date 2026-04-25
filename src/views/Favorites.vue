<template>
  <div class="favorites-page page-container">
    <h1 class="page-title">我的收藏</h1>

    <div v-if="loading" class="loading">
      <div class="spinner"></div>
    </div>

    <template v-else>
      <div v-if="favorites.length > 0" class="favorites-grid">
        <div
          v-for="favorite in favorites"
          :key="favorite.id"
          class="favorite-card card"
        >
          <div class="hotel-image-wrapper" @click="navigateToHotel(favorite.hotelId)">
            <img :src="favorite.hotel.imageUrls[0]" :alt="favorite.hotel.name" class="hotel-image" />
            <button
              @click.stop="removeFavorite(favorite.hotelId)"
              class="remove-btn"
              title="取消收藏"
            >
              ✕
            </button>
            <div class="hotel-tags">
              <span
                v-for="tag in favorite.hotel.tags.slice(0, 2)"
                :key="tag"
                class="hotel-tag"
              >
                {{ tag }}
              </span>
            </div>
          </div>
          <div class="hotel-info">
            <h3 class="hotel-name" @click="navigateToHotel(favorite.hotelId)">
              {{ favorite.hotel.name }}
            </h3>
            <div class="hotel-location">
              📍 {{ favorite.hotel.city }} {{ favorite.hotel.district }}
            </div>
            <div class="hotel-rating">
              <span class="rating-score">{{ favorite.hotel.rating }}</span>
              <span class="review-count">{{ favorite.hotel.reviewCount }} 条评价</span>
            </div>
            <div class="hotel-price">
              <span class="price-value">¥{{ favorite.hotel.price }}</span>
              <span class="price-unit">起/晚</span>
              <span v-if="favorite.hotel.originalPrice > favorite.hotel.price" class="original-price">
                ¥{{ favorite.hotel.originalPrice }}
              </span>
            </div>
          </div>
          <div class="card-actions">
            <button
              @click="navigateToHotel(favorite.hotelId)"
              class="btn btn-primary book-btn"
            >
              立即预订
            </button>
            <button
              @click="removeFavorite(favorite.hotelId)"
              class="btn btn-secondary remove-favorite-btn"
            >
              取消收藏
            </button>
          </div>
        </div>
      </div>

      <div v-else class="empty-state">
        <div class="empty-state-icon">❤️</div>
        <p class="empty-state-text">您还没有收藏任何酒店</p>
        <p class="empty-hint">去逛逛，发现喜欢的酒店吧！</p>
        <router-link to="/hotels" class="btn btn-primary">去看看</router-link>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import { useFavoriteStore } from '@/stores/favorite'
import type { Favorite } from '@/types'

const router = useRouter()
const favoriteStore = useFavoriteStore()

const loading = ref(false)

const favorites = computed<Favorite[]>(() => favoriteStore.favoriteList)

function navigateToHotel(hotelId: string) {
  router.push(`/hotels/${hotelId}`)
}

function removeFavorite(hotelId: string) {
  if (confirm('确定要取消收藏吗？')) {
    favoriteStore.removeFavorite(hotelId)
  }
}

onMounted(() => {
  favoriteStore.fetchFavorites()
})
</script>

<style scoped>
.favorites-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 24px;
}

.favorite-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s;
}

.favorite-card:hover {
  transform: translateY(-4px);
}

.hotel-image-wrapper {
  position: relative;
  height: 200px;
  overflow: hidden;
}

.hotel-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s;
}

.favorite-card:hover .hotel-image {
  transform: scale(1.05);
}

.remove-btn {
  position: absolute;
  top: 12px;
  right: 12px;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.9);
  border: none;
  font-size: 16px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s;
  z-index: 1;
}

.remove-btn:hover {
  background: #fef2f2;
  color: #ef4444;
}

.hotel-tags {
  position: absolute;
  bottom: 12px;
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

.hotel-info {
  padding: 16px;
  flex: 1;
}

.hotel-name {
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 8px;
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
  background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%);
  color: white;
  padding: 2px 8px;
  border-radius: 4px;
  font-weight: 600;
  font-size: 13px;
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

.price-value {
  font-size: 20px;
  font-weight: 700;
  color: #ef4444;
}

.price-unit {
  font-size: 12px;
  color: #6b7280;
}

.original-price {
  font-size: 12px;
  color: #9ca3af;
  text-decoration: line-through;
  margin-left: 8px;
}

.card-actions {
  display: flex;
  gap: 12px;
  padding: 16px;
  padding-top: 0;
}

.book-btn,
.remove-favorite-btn {
  flex: 1;
  padding: 10px;
  font-size: 14px;
}

.empty-hint {
  font-size: 14px;
  color: #9ca3af;
  margin-bottom: 24px;
}

@media (max-width: 768px) {
  .favorites-grid {
    grid-template-columns: 1fr;
  }
}
</style>
