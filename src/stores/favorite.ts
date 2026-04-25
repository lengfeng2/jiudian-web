import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Favorite, Hotel } from '@/types'
import { sampleFavorites, hotels } from '@/mock/data'

export const useFavoriteStore = defineStore('favorite', () => {
  const favoriteList = ref<Favorite[]>([...sampleFavorites])
  const loading = ref(false)

  const favoriteHotelIds = computed(() => {
    return favoriteList.value.map(f => f.hotelId)
  })

  function isFavorite(hotelId: string): boolean {
    return favoriteHotelIds.value.includes(hotelId)
  }

  function addFavorite(hotel: Hotel): Favorite {
    const existing = favoriteList.value.find(f => f.hotelId === hotel.id)
    if (existing) {
      return existing
    }
    const newFavorite: Favorite = {
      id: 'fav_' + Date.now(),
      userId: 'user1',
      hotelId: hotel.id,
      hotel: hotel,
      createdAt: new Date().toISOString()
    }
    favoriteList.value.unshift(newFavorite)
    return newFavorite
  }

  function removeFavorite(hotelId: string): boolean {
    const index = favoriteList.value.findIndex(f => f.hotelId === hotelId)
    if (index !== -1) {
      favoriteList.value.splice(index, 1)
      return true
    }
    return false
  }

  function toggleFavorite(hotel: Hotel): boolean {
    if (isFavorite(hotel.id)) {
      removeFavorite(hotel.id)
      return false
    } else {
      addFavorite(hotel)
      return true
    }
  }

  async function fetchFavorites(): Promise<void> {
    loading.value = true
    await new Promise(resolve => setTimeout(resolve, 300))
    loading.value = false
  }

  return {
    favoriteList,
    loading,
    favoriteHotelIds,
    isFavorite,
    addFavorite,
    removeFavorite,
    toggleFavorite,
    fetchFavorites
  }
})
