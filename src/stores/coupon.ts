import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Coupon } from '@/types'
import { sampleCoupons } from '@/mock/data'

export const useCouponStore = defineStore('coupon', () => {
  const couponList = ref<Coupon[]>([...sampleCoupons])
  const loading = ref(false)

  const activeCoupons = computed(() => {
    return couponList.value.filter(c => c.status === 'active')
  })

  const usedCoupons = computed(() => {
    return couponList.value.filter(c => c.status === 'used')
  })

  const expiredCoupons = computed(() => {
    return couponList.value.filter(c => c.status === 'expired')
  })

  function getCouponById(id: string): Coupon | undefined {
    return couponList.value.find(c => c.id === id)
  }

  function getCouponByCode(code: string): Coupon | undefined {
    return couponList.value.find(c => c.code === code && c.status === 'active')
  }

  function canUseCoupon(coupon: Coupon, totalAmount: number): boolean {
    if (coupon.status !== 'active') {
      return false
    }
    const now = new Date()
    const validFrom = new Date(coupon.validFrom)
    const validTo = new Date(coupon.validTo)
    if (now < validFrom || now > validTo) {
      return false
    }
    if (totalAmount < coupon.minAmount) {
      return false
    }
    return true
  }

  function calculateDiscount(coupon: Coupon, totalAmount: number): number {
    if (!canUseCoupon(coupon, totalAmount)) {
      return 0
    }
    let discount = 0
    if (coupon.type === 'fixed') {
      discount = coupon.value
    } else if (coupon.type === 'discount') {
      discount = totalAmount * (coupon.value / 100)
      if (coupon.maxDiscount && discount > coupon.maxDiscount) {
        discount = coupon.maxDiscount
      }
    }
    return Math.floor(discount)
  }

  function useCoupon(couponId: string): boolean {
    const coupon = couponList.value.find(c => c.id === couponId)
    if (coupon && coupon.status === 'active') {
      coupon.status = 'used'
      coupon.usedAt = new Date().toISOString()
      return true
    }
    return false
  }

  async function fetchCoupons(): Promise<void> {
    loading.value = true
    await new Promise(resolve => setTimeout(resolve, 300))
    loading.value = false
  }

  return {
    couponList,
    loading,
    activeCoupons,
    usedCoupons,
    expiredCoupons,
    getCouponById,
    getCouponByCode,
    canUseCoupon,
    calculateDiscount,
    useCoupon,
    fetchCoupons
  }
})
