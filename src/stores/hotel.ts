import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Hotel, SearchFilter, Banner, City, RoomType } from '@/types'
import { hotels, banners, cities } from '@/mock/data'

export const useHotelStore = defineStore('hotel', () => {
  const hotelList = ref<Hotel[]>([...hotels])
  const currentHotel = ref<Hotel | null>(null)
  const bannerList = ref<Banner[]>([...banners])
  const cityList = ref<City[]>([...cities])
  const loading = ref(false)
  const currentFilter = ref<SearchFilter>({})

  const hotHotels = computed(() => {
    return hotelList.value.filter(h => h.isHot).slice(0, 4)
  })

  const recommendedHotels = computed(() => {
    return hotelList.value.filter(h => h.isRecommended).slice(0, 6)
  })

  function setFilter(filter: SearchFilter) {
    currentFilter.value = { ...currentFilter.value, ...filter }
  }

  function clearFilter() {
    currentFilter.value = {}
  }

  function searchHotels(filter: SearchFilter): Hotel[] {
    let result = [...hotelList.value]

    if (filter.city) {
      result = result.filter(h => h.city === filter.city)
    }
    if (filter.district) {
      result = result.filter(h => h.district === filter.district)
    }
    if (filter.minPrice !== undefined) {
      result = result.filter(h => h.price >= filter.minPrice!)
    }
    if (filter.maxPrice !== undefined) {
      result = result.filter(h => h.price <= filter.maxPrice!)
    }
    if (filter.rating !== undefined && filter.rating > 0) {
      result = result.filter(h => h.rating >= filter.rating)
    }
    if (filter.keywords) {
      const keyword = filter.keywords.toLowerCase()
      result = result.filter(h =>
        h.name.toLowerCase().includes(keyword) ||
        h.description.toLowerCase().includes(keyword) ||
        h.tags.some(t => t.toLowerCase().includes(keyword))
      )
    }
    if (filter.facilities && filter.facilities.length > 0) {
      result = result.filter(h =>
        filter.facilities!.every(f => h.facilities.includes(f))
      )
    }

    if (filter.sortBy) {
      switch (filter.sortBy) {
        case 'price_asc':
          result.sort((a, b) => a.price - b.price)
          break
        case 'price_desc':
          result.sort((a, b) => b.price - a.price)
          break
        case 'rating_desc':
          result.sort((a, b) => b.rating - a.rating)
          break
        case 'review_count_desc':
          result.sort((a, b) => b.reviewCount - a.reviewCount)
          break
      }
    }

    return result
  }

  function getHotelById(id: string): Hotel | undefined {
    return hotelList.value.find(h => h.id === id)
  }

  function getRoomById(hotelId: string, roomId: string): RoomType | undefined {
    const hotel = getHotelById(hotelId)
    return hotel?.roomTypes.find(r => r.id === roomId)
  }

  async function fetchHotels(): Promise<void> {
    loading.value = true
    await new Promise(resolve => setTimeout(resolve, 500))
    loading.value = false
  }

  async function fetchHotelById(id: string): Promise<Hotel | null> {
    loading.value = true
    await new Promise(resolve => setTimeout(resolve, 300))
    const hotel = getHotelById(id)
    currentHotel.value = hotel || null
    loading.value = false
    return currentHotel.value
  }

  return {
    hotelList,
    currentHotel,
    bannerList,
    cityList,
    loading,
    currentFilter,
    hotHotels,
    recommendedHotels,
    setFilter,
    clearFilter,
    searchHotels,
    getHotelById,
    getRoomById,
    fetchHotels,
    fetchHotelById
  }
})
