export interface User {
  id: string
  username: string
  password?: string
  nickname: string
  avatar: string
  phone: string
  email: string
  gender: 'male' | 'female' | 'unknown'
  createdAt: string
  level: number
  points: number
}

export interface Hotel {
  id: string
  name: string
  description: string
  city: string
  district: string
  address: string
  latitude: number
  longitude: number
  price: number
  originalPrice: number
  rating: number
  reviewCount: number
  imageUrls: string[]
  roomTypes: RoomType[]
  facilities: string[]
  policies: {
    checkInTime: string
    checkOutTime: string
    cancelPolicy: string
  }
  isHot: boolean
  isRecommended: boolean
  tags: string[]
}

export interface RoomType {
  id: string
  name: string
  description: string
  price: number
  originalPrice: number
  area: number
  bedType: string
  maxGuests: number
  imageUrls: string[]
  facilities: string[]
  stock: number
}

export interface Order {
  id: string
  orderNo: string
  userId: string
  hotelId: string
  hotelName: string
  hotelImage: string
  roomTypeId: string
  roomTypeName: string
  checkInDate: string
  checkOutDate: string
  nightCount: number
  guestCount: number
  pricePerNight: number
  totalPrice: number
  discountAmount: number
  couponId?: string
  couponCode?: string
  status: 'pending' | 'paid' | 'confirmed' | 'checkin' | 'checkout' | 'cancelled' | 'refunded'
  contactName: string
  contactPhone: string
  specialRequests?: string
  createdAt: string
  paidAt?: string
  confirmedAt?: string
  checkinAt?: string
  checkoutAt?: string
  cancelledAt?: string
  refundedAt?: string
}

export interface Review {
  id: string
  userId: string
  userName: string
  userAvatar: string
  hotelId: string
  orderId: string
  rating: number
  content: string
  imageUrls: string[]
  createdAt: string
  reply?: {
    content: string
    createdAt: string
  }
}

export interface Favorite {
  id: string
  userId: string
  hotelId: string
  hotel: Hotel
  createdAt: string
}

export interface Coupon {
  id: string
  name: string
  code: string
  type: 'discount' | 'fixed'
  value: number
  minAmount: number
  validFrom: string
  validTo: string
  maxDiscount?: number
  description: string
  status: 'active' | 'used' | 'expired'
  usedAt?: string
}

export interface Message {
  id: string
  userId: string
  type: 'system' | 'order' | 'coupon' | 'promotion'
  title: string
  content: string
  isRead: boolean
  createdAt: string
  readAt?: string
  relatedId?: string
}

export interface Banner {
  id: string
  imageUrl: string
  title: string
  linkUrl: string
  order: number
  isActive: boolean
}

export interface City {
  code: string
  name: string
  pinyin: string
  districts: District[]
}

export interface District {
  code: string
  name: string
  pinyin: string
}

export interface SearchFilter {
  city?: string
  district?: string
  checkInDate?: string
  checkOutDate?: string
  minPrice?: number
  maxPrice?: number
  rating?: number
  facilities?: string[]
  keywords?: string
  sortBy?: 'price_asc' | 'price_desc' | 'rating_desc' | 'review_count_desc'
}
