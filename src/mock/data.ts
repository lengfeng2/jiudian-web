import type {
  User,
  Hotel,
  RoomType,
  Order,
  Review,
  Favorite,
  Coupon,
  Message,
  Banner,
  City
} from '@/types'

const generateId = () => Math.random().toString(36).substring(2, 11)

export const cities: City[] = [
  {
    code: 'beijing',
    name: '北京',
    pinyin: 'beijing',
    districts: [
      { code: 'chaoyang', name: '朝阳区', pinyin: 'chaoyang' },
      { code: 'haidian', name: '海淀区', pinyin: 'haidian' },
      { code: 'dongcheng', name: '东城区', pinyin: 'dongcheng' },
      { code: 'xicheng', name: '西城区', pinyin: 'xicheng' },
      { code: 'fengtai', name: '丰台区', pinyin: 'fengtai' }
    ]
  },
  {
    code: 'shanghai',
    name: '上海',
    pinyin: 'shanghai',
    districts: [
      { code: 'pudong', name: '浦东新区', pinyin: 'pudong' },
      { code: 'huangpu', name: '黄浦区', pinyin: 'huangpu' },
      { code: 'xuhui', name: '徐汇区', pinyin: 'xuhui' },
      { code: 'jingan', name: '静安区', pinyin: 'jingan' },
      { code: 'changning', name: '长宁区', pinyin: 'changning' }
    ]
  },
  {
    code: 'hangzhou',
    name: '杭州',
    pinyin: 'hangzhou',
    districts: [
      { code: 'xihu', name: '西湖区', pinyin: 'xihu' },
      { code: 'shangcheng', name: '上城区', pinyin: 'shangcheng' },
      { code: 'xiaoshan', name: '萧山区', pinyin: 'xiaoshan' },
      { code: 'yuhang', name: '余杭区', pinyin: 'yuhang' }
    ]
  },
  {
    code: 'chengdu',
    name: '成都',
    pinyin: 'chengdu',
    districts: [
      { code: 'jinjiang', name: '锦江区', pinyin: 'jinjiang' },
      { code: 'qingyang', name: '青羊区', pinyin: 'qingyang' },
      { code: 'wuhou', name: '武侯区', pinyin: 'wuhou' },
      { code: 'gaoxin', name: '高新区', pinyin: 'gaoxin' }
    ]
  }
]

export const banners: Banner[] = [
  {
    id: 'banner1',
    imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=luxury%20hotel%20lobby%20with%20modern%20interior%20design%20warm%20lighting%20elegant%20furniture&image_size=landscape_16_9',
    title: '精选奢华酒店',
    linkUrl: '/hotels?city=beijing',
    order: 1,
    isActive: true
  },
  {
    id: 'banner2',
    imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cozy%20boutique%20bedroom%20with%20large%20windows%20city%20view%20comfortable%20bed%20romantic%20atmosphere&image_size=landscape_16_9',
    title: '浪漫蜜月房特惠',
    linkUrl: '/hotels?city=shanghai',
    order: 2,
    isActive: true
  },
  {
    id: 'banner3',
    imageUrl: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=beautiful%20lake%20view%20resort%20hotel%20morning%20sunlight%20peaceful%20nature%20scenery&image_size=landscape_16_9',
    title: '西湖湖景民宿',
    linkUrl: '/hotels?city=hangzhou',
    order: 3,
    isActive: true
  }
]

export const hotels: Hotel[] = [
  {
    id: 'hotel1',
    name: '北京朝阳豪华精选酒店',
    description: '坐落于北京朝阳区CBD核心区域，紧邻国贸商圈，拥有300间客房和套房。酒店配备顶级设施，包括无边泳池、健身中心、米其林餐厅等。房间装修豪华典雅，配备智能家居系统，提供24小时管家服务。',
    city: 'beijing',
    district: 'chaoyang',
    address: '北京市朝阳区建国门外大街1号',
    latitude: 39.915285,
    longitude: 116.456841,
    price: 1288,
    originalPrice: 1588,
    rating: 4.8,
    reviewCount: 2356,
    imageUrls: [
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=luxury%20five%20star%20hotel%20exterior%20modern%20architecture%20beijing%20city&image_size=square_hd',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=elegant%20hotel%20lobby%20marble%20floor%20crystal%20chandelier%20reception%20desk&image_size=square_hd',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=deluxe%20king%20room%20luxury%20bedding%20city%20view%20modern%20furniture&image_size=square_hd'
    ],
    roomTypes: [
      {
        id: 'room1',
        name: '豪华大床房',
        description: '45平米豪华大床房，配备特大号睡床、智能控制系统、高速WiFi、保险箱、迷你吧等设施。',
        price: 1288,
        originalPrice: 1588,
        area: 45,
        bedType: '特大床 2.0m',
        maxGuests: 2,
        imageUrls: [
          'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=deluxe%20king%20bed%20room%20luxury%20hotel%20modern%20interior%20design&image_size=square_hd'
        ],
        facilities: ['免费WiFi', '空调', '电视', '迷你吧', '保险箱', '吹风机', '浴袍', '拖鞋'],
        stock: 10
      },
      {
        id: 'room2',
        name: '行政套房',
        description: '80平米行政套房，独立客厅和卧室，配备行政礼遇，可享受行政酒廊服务。',
        price: 2588,
        originalPrice: 3288,
        area: 80,
        bedType: '特大床 2.0m',
        maxGuests: 2,
        imageUrls: [
          'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=executive%20suite%20hotel%20separate%20living%20room%20bedroom%20luxury%20furniture&image_size=square_hd'
        ],
        facilities: ['免费WiFi', '空调', '电视', '迷你吧', '保险箱', '浴袍', '拖鞋', '行政酒廊', 'Nespresso咖啡机'],
        stock: 5
      },
      {
        id: 'room3',
        name: '总统套房',
        description: '200平米总统套房，豪华装修，配备私人管家服务，适合高端商务接待。',
        price: 8888,
        originalPrice: 12888,
        area: 200,
        bedType: '特大床 2.2m',
        maxGuests: 4,
        imageUrls: [
          'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=presidential%20suite%20luxury%20hotel%20opulent%20interior%20private%20dining%20room&image_size=square_hd'
        ],
        facilities: ['免费WiFi', '空调', '多台电视', '私人泳池', '私人管家', '商务中心', '私人餐厅'],
        stock: 1
      }
    ],
    facilities: ['免费WiFi', '停车场', '健身房', '游泳池', '餐厅', '酒吧', 'Spa', '商务中心', '洗衣服务', '24小时前台'],
    policies: {
      checkInTime: '14:00',
      checkOutTime: '12:00',
      cancelPolicy: '入住前24小时可免费取消，24小时内取消收取首晚房费50%'
    },
    isHot: true,
    isRecommended: true,
    tags: ['豪华酒店', 'CBD', '商务首选', '游泳池']
  },
  {
    id: 'hotel2',
    name: '上海外滩精品民宿',
    description: '坐落于上海外滩历史建筑群中，融合了欧式古典与现代简约风格。每间客房都能欣赏到黄浦江美景，提供个性化的管家服务，是体验老上海风情的绝佳选择。',
    city: 'shanghai',
    district: 'huangpu',
    address: '上海市黄浦区外滩中山东一路18号',
    latitude: 31.239120,
    longitude: 121.490630,
    price: 888,
    originalPrice: 1188,
    rating: 4.9,
    reviewCount: 1892,
    imageUrls: [
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=shanghai%20bund%20historic%20building%20boutique%20hotel%20river%20view%20european%20style&image_size=square_hd',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=vintage%20style%20hotel%20lobby%20shanghai%20art%20deco%20furniture%20chandelier&image_size=square_hd',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=river%20view%20room%20shanghai%20bund%20large%20window%20huangpu%20river%20night%20view&image_size=square_hd'
    ],
    roomTypes: [
      {
        id: 'room4',
        name: '江景大床房',
        description: '35平米江景大床房，落地窗设计，可欣赏黄浦江绝美景色。',
        price: 888,
        originalPrice: 1188,
        area: 35,
        bedType: '大床 1.8m',
        maxGuests: 2,
        imageUrls: [
          'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=river%20view%20king%20room%20shanghai%20bund%20large%20window%20city%20night%20view&image_size=square_hd'
        ],
        facilities: ['免费WiFi', '空调', '电视', '迷你吧', '浴袍', '拖鞋', '吹风机'],
        stock: 8
      },
      {
        id: 'room5',
        name: '豪华江景套房',
        description: '60平米豪华江景套房，独立客厅，270度观景落地窗，尊享外滩全景。',
        price: 1688,
        originalPrice: 2288,
        area: 60,
        bedType: '特大床 2.0m',
        maxGuests: 2,
        imageUrls: [
          'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=luxury%20suite%20river%20view%20270%20degree%20window%20shanghai%20bund%20panoramic&image_size=square_hd'
        ],
        facilities: ['免费WiFi', '空调', '电视', '迷你吧', '浴袍', '拖鞋', '咖啡机', '管家服务'],
        stock: 3
      }
    ],
    facilities: ['免费WiFi', '餐厅', '酒吧', '24小时前台', '行李寄存', '叫车服务', '旅游咨询'],
    policies: {
      checkInTime: '15:00',
      checkOutTime: '12:00',
      cancelPolicy: '入住前48小时可免费取消'
    },
    isHot: true,
    isRecommended: true,
    tags: ['精品民宿', '江景房', '历史建筑', '浪漫首选']
  },
  {
    id: 'hotel3',
    name: '杭州西湖湖畔民宿',
    description: '坐落于西湖风景名胜区，步行即可到达断桥残雪。民宿采用中式古典园林风格，庭院内小桥流水，亭台楼阁，让您在喧嚣都市中感受世外桃源般的宁静。',
    city: 'hangzhou',
    district: 'xihu',
    address: '杭州市西湖区北山街88号',
    latitude: 30.256789,
    longitude: 120.145678,
    price: 588,
    originalPrice: 788,
    rating: 4.7,
    reviewCount: 1256,
    imageUrls: [
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=chinese%20traditional%20garden%20hotel%20west%20lake%20hangzhou%20pagoda%20pond%20peaceful&image_size=square_hd',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=traditional%20chinese%20style%20room%20wooden%20furniture%20rice%20paper%20window%20elegant&image_size=square_hd',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=tea%20room%20chinese%20traditional%20hotel%20west%20lake%20view%20relaxing%20atmosphere&image_size=square_hd'
    ],
    roomTypes: [
      {
        id: 'room6',
        name: '园景标准间',
        description: '28平米标准间，中式古典装修，可欣赏庭院园林美景。',
        price: 588,
        originalPrice: 788,
        area: 28,
        bedType: '双床 1.2m',
        maxGuests: 2,
        imageUrls: [
          'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=chinese%20style%20twin%20room%20garden%20view%20wooden%20furniture%20traditional%20decor&image_size=square_hd'
        ],
        facilities: ['免费WiFi', '空调', '电视', '茶具', '浴袍', '拖鞋'],
        stock: 12
      },
      {
        id: 'room7',
        name: '湖景豪华房',
        description: '40平米豪华房，直面西湖，私人露台，可欣赏西湖日出日落。',
        price: 988,
        originalPrice: 1288,
        area: 40,
        bedType: '大床 1.8m',
        maxGuests: 2,
        imageUrls: [
          'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=lake%20view%20room%20private%20balcony%20west%20lake%20hangzhou%20sunset%20view&image_size=square_hd'
        ],
        facilities: ['免费WiFi', '空调', '电视', '茶具', '浴袍', '拖鞋', '私人露台', '欢迎水果'],
        stock: 6
      }
    ],
    facilities: ['免费WiFi', '停车场', '茶室', '中餐厅', '花园', '旅游咨询', '自行车租赁'],
    policies: {
      checkInTime: '14:00',
      checkOutTime: '12:00',
      cancelPolicy: '入住前24小时可免费取消'
    },
    isHot: true,
    isRecommended: false,
    tags: ['湖畔民宿', '中式园林', '西湖景', '度假首选']
  },
  {
    id: 'hotel4',
    name: '成都武侯祠古风客栈',
    description: '坐落于成都武侯祠旁，锦里古街近在咫尺。客栈采用川西民居风格，古朴典雅，让您体验正宗的成都慢生活。提供免费川茶品尝和川剧变脸观赏。',
    city: 'chengdu',
    district: 'wuhou',
    address: '成都市武侯区武侯祠大街231号',
    latitude: 30.647890,
    longitude: 104.045612,
    price: 388,
    originalPrice: 588,
    rating: 4.6,
    reviewCount: 987,
    imageUrls: [
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=chengdu%20traditional%20courtyard%20hotel%20wuhou%20temple%20style%20red%20lanterns%20wooden%20architecture&image_size=square_hd',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=traditional%20chinese%20inn%20room%20wooden%20carved%20furniture%20red%20decor%20cozy%20atmosphere&image_size=square_hd',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=tea%20house%20chengdu%20style%20bamboo%20furniture%20traditional%20china%20relaxing&image_size=square_hd'
    ],
    roomTypes: [
      {
        id: 'room8',
        name: '标准大床房',
        description: '25平米标准间，川西民居风格，温馨舒适。',
        price: 388,
        originalPrice: 588,
        area: 25,
        bedType: '大床 1.5m',
        maxGuests: 2,
        imageUrls: [
          'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=cozy%20chinese%20inn%20room%20wooden%20furniture%20traditional%20decor%20warm%20lighting&image_size=square_hd'
        ],
        facilities: ['免费WiFi', '空调', '电视', '茶具', '拖鞋'],
        stock: 15
      },
      {
        id: 'room9',
        name: '豪华套房',
        description: '50平米套房，独立客厅卧室，仿古雕花家具，尽显古风韵味。',
        price: 688,
        originalPrice: 888,
        area: 50,
        bedType: '大床 1.8m',
        maxGuests: 2,
        imageUrls: [
          'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=luxury%20chinese%20style%20suite%20carved%20wooden%20furniture%20ancient%20china%20elegant&image_size=square_hd'
        ],
        facilities: ['免费WiFi', '空调', '电视', '茶具', '浴袍', '拖鞋', '独立客厅'],
        stock: 4
      }
    ],
    facilities: ['免费WiFi', '停车场', '茶室', '中餐厅', '旅游咨询', '行李寄存'],
    policies: {
      checkInTime: '14:00',
      checkOutTime: '12:00',
      cancelPolicy: '入住前12小时可免费取消'
    },
    isHot: false,
    isRecommended: true,
    tags: ['古风客栈', '武侯祠', '锦里', '川蜀文化']
  },
  {
    id: 'hotel5',
    name: '北京海淀科技园酒店',
    description: '坐落于北京海淀区中关村核心区域，紧邻多所知名高校和科技企业。酒店装修现代简约，配备完善的商务设施，是商务出行和学术交流的理想选择。',
    city: 'beijing',
    district: 'haidian',
    address: '北京市海淀区中关村大街1号',
    latitude: 39.987654,
    longitude: 116.312345,
    price: 688,
    originalPrice: 888,
    rating: 4.5,
    reviewCount: 1567,
    imageUrls: [
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20business%20hotel%20exterior%20glass%20facade%20tech%20park%20beijing&image_size=square_hd',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20business%20hotel%20room%20clean%20simple%20design%20work%20desk%20ergonomic%20chair&image_size=square_hd',
      'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=business%20hotel%20meeting%20room%20modern%20conference%20facility%20projector%20whiteboard&image_size=square_hd'
    ],
    roomTypes: [
      {
        id: 'room10',
        name: '商务标准间',
        description: '30平米标准间，配备宽大办公桌和高速网络，适合商务办公。',
        price: 688,
        originalPrice: 888,
        area: 30,
        bedType: '双床 1.2m',
        maxGuests: 2,
        imageUrls: [
          'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20business%20twin%20room%20work%20desk%20office%20chair%20clean%20minimalist%20design&image_size=square_hd'
        ],
        facilities: ['免费WiFi', '空调', '电视', '办公桌', '办公椅', '保险箱', '吹风机'],
        stock: 20
      },
      {
        id: 'room11',
        name: '行政大床房',
        description: '35平米行政房，更大空间，配备行政礼遇，享受行政楼层专属服务。',
        price: 988,
        originalPrice: 1288,
        area: 35,
        bedType: '大床 1.8m',
        maxGuests: 2,
        imageUrls: [
          'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=executive%20king%20room%20business%20hotel%20luxury%20workspace%20modern%20design&image_size=square_hd'
        ],
        facilities: ['免费WiFi', '空调', '电视', '办公桌', '办公椅', '保险箱', '浴袍', '拖鞋', '行政酒廊'],
        stock: 10
      }
    ],
    facilities: ['免费WiFi', '停车场', '商务中心', '会议室', '健身房', '餐厅', '洗衣服务'],
    policies: {
      checkInTime: '14:00',
      checkOutTime: '12:00',
      cancelPolicy: '入住前24小时可免费取消'
    },
    isHot: false,
    isRecommended: true,
    tags: ['商务酒店', '中关村', '科技园', '高性价比']
  }
]

export const defaultUser: User = {
  id: 'user1',
  username: 'demo',
  password: '123456',
  nickname: '演示用户',
  avatar: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=avatar%20portrait%20friendly%20smiling%20face%20simple%20style&image_size=square',
  phone: '13800138000',
  email: 'demo@example.com',
  gender: 'male',
  createdAt: '2024-01-15T10:30:00Z',
  level: 3,
  points: 2580
}

export const sampleOrders: Order[] = [
  {
    id: 'order1',
    orderNo: 'JD202604250001',
    userId: 'user1',
    hotelId: 'hotel1',
    hotelName: '北京朝阳豪华精选酒店',
    hotelImage: hotels[0].imageUrls[0],
    roomTypeId: 'room1',
    roomTypeName: '豪华大床房',
    checkInDate: '2026-04-26',
    checkOutDate: '2026-04-28',
    nightCount: 2,
    guestCount: 2,
    pricePerNight: 1288,
    totalPrice: 2576,
    discountAmount: 100,
    couponId: 'coupon1',
    couponCode: 'NEW100',
    status: 'confirmed',
    contactName: '演示用户',
    contactPhone: '13800138000',
    specialRequests: '请安排高楼层房间',
    createdAt: '2026-04-25T10:30:00Z',
    confirmedAt: '2026-04-25T10:35:00Z'
  },
  {
    id: 'order2',
    orderNo: 'JD202604200002',
    userId: 'user1',
    hotelId: 'hotel2',
    hotelName: '上海外滩精品民宿',
    hotelImage: hotels[1].imageUrls[0],
    roomTypeId: 'room4',
    roomTypeName: '江景大床房',
    checkInDate: '2026-04-20',
    checkOutDate: '2026-04-22',
    nightCount: 2,
    guestCount: 2,
    pricePerNight: 888,
    totalPrice: 1776,
    discountAmount: 0,
    status: 'completed',
    contactName: '演示用户',
    contactPhone: '13800138000',
    createdAt: '2026-04-19T15:20:00Z',
    paidAt: '2026-04-19T15:22:00Z',
    checkinAt: '2026-04-20T16:00:00Z',
    checkoutAt: '2026-04-22T11:30:00Z'
  }
]

export const sampleReviews: Review[] = [
  {
    id: 'review1',
    userId: 'user1',
    userName: '演示用户',
    userAvatar: defaultUser.avatar,
    hotelId: 'hotel2',
    orderId: 'order2',
    rating: 5,
    content: '非常棒的住宿体验！江景房的视野非常好，可以看到外滩的夜景。房间干净整洁，服务也很贴心。强烈推荐来上海旅游的朋友入住！',
    imageUrls: [],
    createdAt: '2026-04-23T10:00:00Z',
    reply: {
      content: '感谢您的好评！我们会继续努力为每一位客人提供优质的服务。期待您的再次光临！',
      createdAt: '2026-04-23T14:30:00Z'
    }
  }
]

export const sampleFavorites: Favorite[] = [
  {
    id: 'fav1',
    userId: 'user1',
    hotelId: 'hotel1',
    hotel: hotels[0],
    createdAt: '2026-04-20T10:00:00Z'
  },
  {
    id: 'fav2',
    userId: 'user1',
    hotelId: 'hotel3',
    hotel: hotels[2],
    createdAt: '2026-04-22T15:30:00Z'
  }
]

export const sampleCoupons: Coupon[] = [
  {
    id: 'coupon1',
    name: '新用户专享券',
    code: 'NEW100',
    type: 'fixed',
    value: 100,
    minAmount: 500,
    validFrom: '2026-01-01T00:00:00Z',
    validTo: '2026-12-31T23:59:59Z',
    description: '新用户首单立减100元，满500元可用',
    status: 'used'
  },
  {
    id: 'coupon2',
    name: '周末特惠券',
    code: 'WEEKEND20',
    type: 'discount',
    value: 20,
    minAmount: 1000,
    validFrom: '2026-01-01T00:00:00Z',
    validTo: '2026-06-30T23:59:59Z',
    maxDiscount: 200,
    description: '周末入住享8折优惠，满1000元可用，最高减200元',
    status: 'active'
  },
  {
    id: 'coupon3',
    name: '会员专享券',
    code: 'VIP150',
    type: 'fixed',
    value: 150,
    minAmount: 800,
    validFrom: '2026-01-01T00:00:00Z',
    validTo: '2026-12-31T23:59:59Z',
    description: 'VIP会员专享立减150元，满800元可用',
    status: 'active'
  }
]

export const sampleMessages: Message[] = [
  {
    id: 'msg1',
    userId: 'user1',
    type: 'order',
    title: '订单确认通知',
    content: '您的订单 JD202604250001 已确认。预订北京朝阳豪华精选酒店豪华大床房，入住时间：2026-04-26，离店时间：2026-04-28。',
    isRead: true,
    createdAt: '2026-04-25T10:35:00Z',
    readAt: '2026-04-25T10:40:00Z',
    relatedId: 'order1'
  },
  {
    id: 'msg2',
    userId: 'user1',
    type: 'coupon',
    title: '优惠券已发放',
    content: '恭喜！您获得了一张会员专享券。优惠券代码：VIP150，立减150元，有效期至2026年12月31日。',
    isRead: false,
    createdAt: '2026-04-24T09:00:00Z',
    relatedId: 'coupon3'
  },
  {
    id: 'msg3',
    userId: 'user1',
    type: 'promotion',
    title: '五一大促销',
    content: '五一黄金周特惠来袭！精选酒店低至5折起，更有多重优惠券等您来领。活动时间：2026年4月29日至5月5日。',
    isRead: false,
    createdAt: '2026-04-23T16:00:00Z'
  }
]
