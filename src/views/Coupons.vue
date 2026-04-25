<template>
  <div class="coupons-page page-container">
    <h1 class="page-title">我的优惠券</h1>

    <div class="coupon-tabs">
      <button
        v-for="tab in tabs"
        :key="tab.value"
        class="tab-btn"
        :class="{ active: activeTab === tab.value }"
        @click="activeTab = tab.value"
      >
        {{ tab.label }}
        <span v-if="getTabCount(tab.value) > 0" class="tab-count">
          ({{ getTabCount(tab.value) }})
        </span>
      </button>
    </div>

    <div v-if="loading" class="loading">
      <div class="spinner"></div>
    </div>

    <template v-else>
      <div v-if="filteredCoupons.length > 0" class="coupons-grid">
        <div
          v-for="coupon in filteredCoupons"
          :key="coupon.id"
          class="coupon-card"
          :class="{
            active: coupon.status === 'active',
            used: coupon.status === 'used',
            expired: coupon.status === 'expired'
          }"
        >
          <div class="coupon-left">
            <div class="coupon-value">
              <span v-if="coupon.type === 'fixed'" class="value">
                <span class="currency">¥</span>{{ coupon.value }}
              </span>
              <span v-else class="value">
                {{ 100 - coupon.value }}<span class="percent">折</span>
              </span>
            </div>
            <div class="coupon-condition">
              满{{ coupon.minAmount }}元可用
            </div>
          </div>
          <div class="coupon-middle">
            <div class="coupon-circle top"></div>
            <div class="coupon-circle bottom"></div>
          </div>
          <div class="coupon-right">
            <h3 class="coupon-name">{{ coupon.name }}</h3>
            <p class="coupon-desc">{{ coupon.description }}</p>
            <div class="coupon-validity">
              有效期：{{ formatDate(coupon.validFrom) }} 至 {{ formatDate(coupon.validTo) }}
            </div>
            <div v-if="coupon.status === 'active'" class="coupon-actions">
              <button
                @click="useCoupon(coupon)"
                class="btn btn-primary use-btn"
              >
                立即使用
              </button>
            </div>
            <div v-else class="coupon-status-tag">
              {{ coupon.status === 'used' ? '已使用' : '已过期' }}
            </div>
          </div>
        </div>
      </div>

      <div v-else class="empty-state">
        <div class="empty-state-icon">🎫</div>
        <p class="empty-state-text">暂无可用优惠券</p>
        <p class="empty-hint">关注我们，不错过任何优惠活动！</p>
        <router-link to="/hotels" class="btn btn-primary">去预订</router-link>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useCouponStore } from '@/stores/coupon'
import type { Coupon } from '@/types'

const router = useRouter()
const couponStore = useCouponStore()

const loading = ref(false)

const tabs = [
  { label: '全部', value: 'all' },
  { label: '可使用', value: 'active' },
  { label: '已使用', value: 'used' },
  { label: '已过期', value: 'expired' }
]

const activeTab = ref('all')

const filteredCoupons = computed<Coupon[]>(() => {
  switch (activeTab.value) {
    case 'active':
      return couponStore.activeCoupons
    case 'used':
      return couponStore.usedCoupons
    case 'expired':
      return couponStore.expiredCoupons
    default:
      return couponStore.couponList
  }
})

function getTabCount(tabValue: string): number {
  switch (tabValue) {
    case 'active':
      return couponStore.activeCoupons.length
    case 'used':
      return couponStore.usedCoupons.length
    case 'expired':
      return couponStore.expiredCoupons.length
    default:
      return couponStore.couponList.length
  }
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr)
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

function useCoupon(coupon: Coupon) {
  router.push('/hotels')
}

onMounted(() => {
  couponStore.fetchCoupons()
})
</script>

<style scoped>
.coupon-tabs {
  display: flex;
  gap: 8px;
  margin-bottom: 32px;
}

.tab-btn {
  padding: 10px 24px;
  border: 1px solid #d1d5db;
  border-radius: 20px;
  background: white;
  font-size: 14px;
  color: #6b7280;
  cursor: pointer;
  transition: all 0.3s;
}

.tab-btn:hover {
  border-color: #667eea;
  color: #667eea;
}

.tab-btn.active {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-color: transparent;
  color: white;
}

.tab-count {
  margin-left: 4px;
}

.coupons-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(480px, 1fr));
  gap: 24px;
}

.coupon-card {
  display: flex;
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  position: relative;
}

.coupon-card.active {
  border: 2px solid #667eea;
}

.coupon-card.used,
.coupon-card.expired {
  opacity: 0.7;
}

.coupon-left {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-width: 140px;
}

.coupon-card.used .coupon-left,
.coupon-card.expired .coupon-left {
  background: #9ca3af;
}

.coupon-value {
  text-align: center;
  margin-bottom: 8px;
}

.value {
  font-size: 36px;
  font-weight: 700;
}

.currency {
  font-size: 20px;
}

.percent {
  font-size: 16px;
}

.coupon-condition {
  font-size: 12px;
  opacity: 0.9;
}

.coupon-middle {
  position: relative;
  width: 0;
  z-index: 1;
}

.coupon-circle {
  position: absolute;
  width: 16px;
  height: 16px;
  background: #f5f7fa;
  border-radius: 50%;
  left: -8px;
}

.coupon-circle.top {
  top: -8px;
}

.coupon-circle.bottom {
  bottom: -8px;
}

.coupon-right {
  flex: 1;
  padding: 24px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.coupon-name {
  font-size: 16px;
  font-weight: 600;
  color: #1f2937;
  margin-bottom: 8px;
}

.coupon-desc {
  font-size: 13px;
  color: #6b7280;
  margin-bottom: 12px;
}

.coupon-validity {
  font-size: 12px;
  color: #9ca3af;
  margin-bottom: 16px;
}

.coupon-actions {
  display: flex;
}

.use-btn {
  padding: 8px 24px;
  font-size: 13px;
}

.coupon-status-tag {
  display: inline-block;
  padding: 4px 12px;
  background: #f3f4f6;
  color: #6b7280;
  border-radius: 4px;
  font-size: 12px;
  align-self: flex-start;
}

.empty-hint {
  font-size: 14px;
  color: #9ca3af;
  margin-bottom: 24px;
}

@media (max-width: 768px) {
  .coupon-tabs {
    overflow-x: auto;
    padding-bottom: 8px;
  }
  
  .coupons-grid {
    grid-template-columns: 1fr;
  }
  
  .coupon-left {
    min-width: 120px;
  }
  
  .value {
    font-size: 28px;
  }
}
</style>
