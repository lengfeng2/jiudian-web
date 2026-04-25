import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Review } from '@/types'
import { sampleReviews } from '@/mock/data'

export const useReviewStore = defineStore('review', () => {
  const reviewList = ref<Review[]>([...sampleReviews])
  const loading = ref(false)

  function getReviewsByHotelId(hotelId: string): Review[] {
    return reviewList.value.filter(r => r.hotelId === hotelId)
  }

  function getReviewsByUserId(userId: string): Review[] {
    return reviewList.value.filter(r => r.userId === userId)
  }

  function getReviewById(id: string): Review | undefined {
    return reviewList.value.find(r => r.id === id)
  }

  function addReview(review: Omit<Review, 'id' | 'createdAt'>): Review {
    const newReview: Review = {
      id: 'review_' + Date.now(),
      ...review,
      createdAt: new Date().toISOString()
    }
    reviewList.value.unshift(newReview)
    return newReview
  }

  function getAverageRating(hotelId: string): number {
    const reviews = getReviewsByHotelId(hotelId)
    if (reviews.length === 0) {
      return 0
    }
    const total = reviews.reduce((sum, r) => sum + r.rating, 0)
    return Math.round((total / reviews.length) * 10) / 10
  }

  async function fetchReviews(hotelId?: string): Promise<void> {
    loading.value = true
    await new Promise(resolve => setTimeout(resolve, 300))
    loading.value = false
  }

  return {
    reviewList,
    loading,
    getReviewsByHotelId,
    getReviewsByUserId,
    getReviewById,
    addReview,
    getAverageRating,
    fetchReviews
  }
})
