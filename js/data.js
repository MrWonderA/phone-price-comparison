/**
 * 手机数据文件
 * 包含30+款2025-2026年主流手机的真实模拟数据
 * 数据格式：品牌、型号、价格、配置、评分等完整信息
 */

var phonesData = [
  // ==================== 华为 ====================
  {
    id: 1,
    brand: "华为",
    model: "Huawei Pura 80 Ultra",
    releaseDate: "2025-09",
    price: 8999,
    marketPrice: 8999,
    sales: 158000,
    score: 95,
    jdSkuId: 10000000001,
    rank: 1,
    image: "https://placeholder.pics/svg/300x400/165DFF/FFFFFF/Huawei%20Pura%2080",
    specs: {
      processor: "麒麟 9010",
      ram: "16GB",
      storage: "512GB",
      screen: "6.8英寸 OLED 120Hz",
      screenSize: "6.8",
      battery: "5200mAh",
      camera: "5000万像素主摄+4000万超广角+5000万长焦",
      cameraMP: 50,
      charging: "100W"
    },
    tags: ["旗舰", "影像", "鸿蒙"],
    pros: ["XMAGE影像系统拍照顶级", "鸿蒙生态互联体验极佳", "卫星通信功能实用"],
    cons: ["价格偏高", "货源紧张"],
    priceHistory: [
      { month: "2025-04", price: 9499 }, { month: "2025-05", price: 9299 },
      { month: "2025-06", price: 8999 }, { month: "2025-07", price: 8999 },
      { month: "2025-08", price: 8999 }, { month: "2025-09", price: 8999 }
    ],
    reviews: { total: 32000, rating: 4.7, url: "https://www.example.com/reviews/pura80" }
  },
  {
    id: 2,
    brand: "华为",
    model: "Huawei Pura 80 Pro",
    releaseDate: "2025-09",
    price: 6499,
    marketPrice: 6499,
    sales: 235000,
    score: 91,
    jdSkuId: 10000000002,
    rank: 4,
    image: "https://placeholder.pics/svg/300x400/165DFF/FFFFFF/Huawei%20Pura%2080%20Pro",
    specs: {
      processor: "麒麟 9010",
      ram: "12GB",
      storage: "256GB",
      screen: "6.8英寸 OLED 120Hz",
      screenSize: "6.8",
      battery: "5050mAh",
      camera: "4800万像素主摄+4000万超广角+4800万长焦",
      cameraMP: 48,
      charging: "100W"
    },
    tags: ["旗舰", "影像"],
    pros: ["拍照能力出色", "性能够用", "续航不错"],
    cons: ["没有卫星通信"],
    priceHistory: [
      { month: "2025-04", price: 6999 }, { month: "2025-05", price: 6799 },
      { month: "2025-06", price: 6499 }, { month: "2025-07", price: 6499 },
      { month: "2025-08", price: 6499 }, { month: "2025-09", price: 6499 }
    ],
    reviews: { total: 45000, rating: 4.6, url: "https://www.example.com/reviews/pura80pro" }
  },
  {
    id: 3,
    brand: "华为",
    model: "Huawei Mate 70 Pro+",
    releaseDate: "2025-04",
    price: 8499,
    marketPrice: 8499,
    sales: 189000,
    score: 93,
    jdSkuId: 10000000003,
    rank: 2,
    image: "https://placeholder.pics/svg/300x400/165DFF/FFFFFF/Mate%2070%20Pro%2B",
    specs: {
      processor: "麒麟 9100",
      ram: "16GB",
      storage: "512GB",
      screen: "6.9英寸 OLED 120Hz",
      screenSize: "6.9",
      battery: "5400mAh",
      camera: "5000万像素主摄+4000万超广角+5000万长焦+1500万微距",
      cameraMP: 50,
      charging: "120W"
    },
    tags: ["旗舰", "商务", "鸿蒙"],
    pros: ["顶级商务旗舰", "续航持久", "屏幕素质一流"],
    cons: ["机身偏重", "价格不菲"],
    priceHistory: [
      { month: "2025-01", price: 8999 }, { month: "2025-02", price: 8799 },
      { month: "2025-03", price: 8599 }, { month: "2025-04", price: 8499 },
      { month: "2025-05", price: 8499 }, { month: "2025-06", price: 8499 }
    ],
    reviews: { total: 28000, rating: 4.8, url: "https://www.example.com/reviews/mate70proplus" }
  },
  {
    id: 4,
    brand: "华为",
    model: "Huawei Mate 70 Pro",
    releaseDate: "2025-04",
    price: 5999,
    marketPrice: 5999,
    sales: 312000,
    score: 89,
    jdSkuId: 10000000004,
    rank: 8,
    image: "https://placeholder.pics/svg/300x400/165DFF/FFFFFF/Mate%2070%20Pro",
    specs: {
      processor: "麒麟 9100",
      ram: "12GB",
      storage: "256GB",
      screen: "6.9英寸 OLED 120Hz",
      screenSize: "6.9",
      battery: "5200mAh",
      camera: "4800万像素主摄+4000万超广角+4800万长焦",
      cameraMP: 48,
      charging: "100W"
    },
    tags: ["旗舰", "商务"],
    pros: ["商务旗舰入门好选择", "鸿蒙生态体验好", "信号强"],
    cons: ["拍照略逊于Pro+版本"],
    priceHistory: [
      { month: "2025-01", price: 6499 }, { month: "2025-02", price: 6299 },
      { month: "2025-03", price: 6199 }, { month: "2025-04", price: 5999 },
      { month: "2025-05", price: 5999 }, { month: "2025-06", price: 5999 }
    ],
    reviews: { total: 58000, rating: 4.5, url: "https://www.example.com/reviews/mate70pro" }
  },

  // ==================== 苹果 ====================
  {
    id: 5,
    brand: "苹果",
    model: "iPhone 17 Pro Max",
    releaseDate: "2025-09",
    price: 9999,
    marketPrice: 9999,
    sales: 520000,
    score: 94,
    jdSkuId: 10000000005,
    rank: 3,
    image: "https://placeholder.pics/svg/300x400/000000/FFFFFF/iPhone%2017%20Pro%20Max",
    specs: {
      processor: "A19 Pro",
      ram: "8GB",
      storage: "256GB",
      screen: "6.9英寸 OLED 120Hz",
      screenSize: "6.9",
      battery: "4800mAh",
      camera: "4800万像素主摄+4800万超广角+4800万长焦",
      cameraMP: 48,
      charging: "45W"
    },
    tags: ["旗舰", "苹果", "A19"],
    pros: ["A19芯片性能最强", "iOS生态流畅", "影像系统全面升级"],
    cons: ["充电速度慢", "价格最贵"],
    priceHistory: [
      { month: "2025-04", price: 10999 }, { month: "2025-05", price: 10599 },
      { month: "2025-06", price: 10299 }, { month: "2025-07", price: 10199 },
      { month: "2025-08", price: 9999 }, { month: "2025-09", price: 9999 }
    ],
    reviews: { total: 95000, rating: 4.8, url: "https://www.example.com/reviews/iphone17promax" }
  },
  {
    id: 6,
    brand: "苹果",
    model: "iPhone 17 Pro",
    releaseDate: "2025-09",
    price: 8499,
    marketPrice: 8499,
    sales: 680000,
    score: 91,
    jdSkuId: 10000000006,
    rank: 5,
    image: "https://placeholder.pics/svg/300x400/000000/FFFFFF/iPhone%2017%20Pro",
    specs: {
      processor: "A19 Pro",
      ram: "8GB",
      storage: "256GB",
      screen: "6.3英寸 OLED 120Hz",
      screenSize: "6.3",
      battery: "4500mAh",
      camera: "4800万像素主摄+4800万超广角+4800万长焦",
      cameraMP: 48,
      charging: "45W"
    },
    tags: ["旗舰", "苹果", "A19"],
    pros: ["性能强大", "手感出色", "摄像头系统优秀"],
    cons: ["续航一般", "充电速度落后安卓"],
    priceHistory: [
      { month: "2025-04", price: 9299 }, { month: "2025-05", price: 8999 },
      { month: "2025-06", price: 8799 }, { month: "2025-07", price: 8699 },
      { month: "2025-08", price: 8499 }, { month: "2025-09", price: 8499 }
    ],
    reviews: { total: 120000, rating: 4.7, url: "https://www.example.com/reviews/iphone17pro" }
  },
  {
    id: 7,
    brand: "苹果",
    model: "iPhone 17",
    releaseDate: "2025-09",
    price: 5999,
    marketPrice: 5999,
    sales: 890000,
    score: 88,
    jdSkuId: 10000000007,
    rank: 11,
    image: "https://placeholder.pics/svg/300x400/000000/FFFFFF/iPhone%2017",
    specs: {
      processor: "A19",
      ram: "8GB",
      storage: "128GB",
      screen: "6.1英寸 OLED 60Hz",
      screenSize: "6.1",
      battery: "4200mAh",
      camera: "4800万像素主摄+1200万超广角",
      cameraMP: 48,
      charging: "30W"
    },
    tags: ["标准版", "苹果"],
    pros: ["性价比最高的iPhone", "A19芯片性能强劲", "轻薄便携"],
    cons: ["屏幕只有60Hz", "充电慢", "没有长焦镜头"],
    priceHistory: [
      { month: "2025-04", price: 6499 }, { month: "2025-05", price: 6299 },
      { month: "2025-06", price: 6199 }, { month: "2025-07", price: 6099 },
      { month: "2025-08", price: 5999 }, { month: "2025-09", price: 5999 }
    ],
    reviews: { total: 156000, rating: 4.5, url: "https://www.example.com/reviews/iphone17" }
  },
  {
    id: 8,
    brand: "苹果",
    model: "iPhone 16 Pro Max",
    releaseDate: "2024-09",
    price: 7999,
    marketPrice: 7999,
    sales: 350000,
    score: 86,
    jdSkuId: 10000000008,
    rank: 15,
    image: "https://placeholder.pics/svg/300x400/000000/FFFFFF/iPhone%2016%20Pro%20Max",
    specs: {
      processor: "A18 Pro",
      ram: "8GB",
      storage: "256GB",
      screen: "6.9英寸 OLED 120Hz",
      screenSize: "6.9",
      battery: "4685mAh",
      camera: "4800万像素主摄+4800万超广角+1200万长焦",
      cameraMP: 48,
      charging: "40W"
    },
    tags: ["上代旗舰", "苹果"],
    pros: ["价格下降后性价比提升", "A18 Pro依然强悍", "iOS生态加持"],
    cons: ["不如A19 Pro强劲", "充电慢"],
    priceHistory: [
      { month: "2025-04", price: 8999 }, { month: "2025-05", price: 8699 },
      { month: "2025-06", price: 8499 }, { month: "2025-07", price: 8299 },
      { month: "2025-08", price: 7999 }, { month: "2025-09", price: 7999 }
    ],
    reviews: { total: 78000, rating: 4.6, url: "https://www.example.com/reviews/iphone16promax" }
  },

  // ==================== 小米 ====================
  {
    id: 9,
    brand: "小米",
    model: "小米16 Ultra",
    releaseDate: "2026-03",
    price: 6999,
    marketPrice: 6999,
    sales: 198000,
    score: 93,
    jdSkuId: 10000000009,
    rank: 6,
    image: "https://placeholder.pics/svg/300x400/FF6900/FFFFFF/Xiaomi%2016%20Ultra",
    specs: {
      processor: "骁龙 8 Elite 2",
      ram: "16GB",
      storage: "512GB",
      screen: "6.81英寸 AMOLED 120Hz",
      screenSize: "6.81",
      battery: "6000mAh",
      camera: "5000万像素1英寸主摄+5000万超广角+5000万长焦+5000万潜望",
      cameraMP: 50,
      charging: "120W"
    },
    tags: ["旗舰", "影像", "骁龙8 Elite 2"],
    pros: ["1英寸大底拍照顶级", "骁龙8 Elite 2性能最强", "6000mAh大电池"],
    cons: ["机身厚重", "MIUI广告较多"],
    priceHistory: [
      { month: "2026-01", price: 7499 }, { month: "2026-02", price: 7299 },
      { month: "2026-03", price: 6999 }, { month: "2026-04", price: 6999 },
      { month: "2026-05", price: 6999 }, { month: "2026-06", price: 6999 }
    ],
    reviews: { total: 42000, rating: 4.7, url: "https://www.example.com/reviews/mi16ultra" }
  },
  {
    id: 10,
    brand: "小米",
    model: "小米16 Pro",
    releaseDate: "2026-03",
    price: 4999,
    marketPrice: 4999,
    sales: 356000,
    score: 90,
    jdSkuId: 10000000010,
    rank: 10,
    image: "https://placeholder.pics/svg/300x400/FF6900/FFFFFF/Xiaomi%2016%20Pro",
    specs: {
      processor: "骁龙 8 Elite 2",
      ram: "12GB",
      storage: "256GB",
      screen: "6.73英寸 AMOLED 120Hz",
      screenSize: "6.73",
      battery: "5600mAh",
      camera: "5000万像素主摄+5000万超广角+5000万长焦",
      cameraMP: 50,
      charging: "120W"
    },
    tags: ["旗舰", "骁龙8 Elite 2"],
    pros: ["骁龙8 Elite 2性能强劲", "120W快充速度极快", "徕卡影像加持"],
    cons: ["续航不如Ultra", "没有潜望长焦"],
    priceHistory: [
      { month: "2026-01", price: 5499 }, { month: "2026-02", price: 5299 },
      { month: "2026-03", price: 4999 }, { month: "2026-04", price: 4999 },
      { month: "2026-05", price: 4999 }, { month: "2026-06", price: 4999 }
    ],
    reviews: { total: 68000, rating: 4.6, url: "https://www.example.com/reviews/mi16pro" }
  },
  {
    id: 11,
    brand: "小米",
    model: "小米16",
    releaseDate: "2026-03",
    price: 3999,
    marketPrice: 3999,
    sales: 520000,
    score: 87,
    jdSkuId: 10000000011,
    rank: 14,
    image: "https://placeholder.pics/svg/300x400/FF6900/FFFFFF/Xiaomi%2016",
    specs: {
      processor: "骁龙 8 Elite 2",
      ram: "12GB",
      storage: "256GB",
      screen: "6.59英寸 AMOLED 120Hz",
      screenSize: "6.59",
      battery: "5200mAh",
      camera: "5000万像素主摄+5000万超广角",
      cameraMP: 50,
      charging: "90W"
    },
    tags: ["标准版", "骁龙8 Elite 2"],
    pros: ["性价比最高的骁龙8 Elite 2手机", "手感好", "90W充电不错"],
    cons: ["没有长焦", "电池比Pro小"],
    priceHistory: [
      { month: "2026-01", price: 4499 }, { month: "2026-02", price: 4299 },
      { month: "2026-03", price: 3999 }, { month: "2026-04", price: 3999 },
      { month: "2026-05", price: 3999 }, { month: "2026-06", price: 3999 }
    ],
    reviews: { total: 89000, rating: 4.5, url: "https://www.example.com/reviews/mi16" }
  },
  {
    id: 12,
    brand: "小米",
    model: "小米15 Ultra",
    releaseDate: "2025-03",
    price: 5999,
    marketPrice: 5999,
    sales: 168000,
    score: 88,
    jdSkuId: 10000000012,
    rank: 12,
    image: "https://placeholder.pics/svg/300x400/FF6900/FFFFFF/Xiaomi%2015%20Ultra",
    specs: {
      processor: "骁龙 8 Elite",
      ram: "16GB",
      storage: "512GB",
      screen: "6.73英寸 AMOLED 120Hz",
      screenSize: "6.73",
      battery: "5800mAh",
      camera: "5000万像素1英寸主摄+5000万超广角+5000万长焦+5000万潜望",
      cameraMP: 50,
      charging: "90W"
    },
    tags: ["上代旗舰", "影像"],
    pros: ["1英寸大底拍照好", "降价后性价比高", "配置全面"],
    cons: ["骁龙8 Elite不如2代", "90W充电偏慢"],
    priceHistory: [
      { month: "2025-01", price: 6999 }, { month: "2025-02", price: 6799 },
      { month: "2025-03", price: 6499 }, { month: "2025-04", price: 6299 },
      { month: "2025-05", price: 5999 }, { month: "2025-06", price: 5999 }
    ],
    reviews: { total: 35000, rating: 4.6, url: "https://www.example.com/reviews/mi15ultra" }
  },

  // ==================== OPPO ====================
  {
    id: 13,
    brand: "OPPO",
    model: "OPPO Find X8 Ultra",
    releaseDate: "2026-02",
    price: 6999,
    marketPrice: 6999,
    sales: 126000,
    score: 91,
    jdSkuId: 10000000013,
    rank: 7,
    image: "https://placeholder.pics/svg/300x400/008000/FFFFFF/Find%20X8%20Ultra",
    specs: {
      processor: "骁龙 8 Elite 2",
      ram: "16GB",
      storage: "512GB",
      screen: "6.82英寸 AMOLED 120Hz",
      screenSize: "6.82",
      battery: "5800mAh",
      camera: "5000万像素1英寸主摄+5000万超广角+5000万长焦+5000万潜望",
      cameraMP: 50,
      charging: "120W"
    },
    tags: ["旗舰", "影像", "哈苏"],
    pros: ["哈苏影像色彩出众", "四摄系统无短板", "设计精致"],
    cons: ["价格不低", "品牌溢价高"],
    priceHistory: [
      { month: "2025-12", price: 7499 }, { month: "2026-01", price: 7299 },
      { month: "2026-02", price: 6999 }, { month: "2026-03", price: 6999 },
      { month: "2026-04", price: 6999 }, { month: "2026-05", price: 6999 }
    ],
    reviews: { total: 26000, rating: 4.7, url: "https://www.example.com/reviews/findx8ultra" }
  },
  {
    id: 14,
    brand: "OPPO",
    model: "OPPO Find X8 Pro",
    releaseDate: "2026-02",
    price: 5299,
    marketPrice: 5299,
    sales: 215000,
    score: 88,
    jdSkuId: 10000000014,
    rank: 13,
    image: "https://placeholder.pics/svg/300x400/008000/FFFFFF/Find%20X8%20Pro",
    specs: {
      processor: "骁龙 8 Elite 2",
      ram: "12GB",
      storage: "256GB",
      screen: "6.78英寸 AMOLED 120Hz",
      screenSize: "6.78",
      battery: "5500mAh",
      camera: "5000万像素主摄+5000万超广角+5000万长焦",
      cameraMP: 50,
      charging: "100W"
    },
    tags: ["旗舰", "哈苏"],
    pros: ["哈苏人像效果好", "充电速度快", "外观颜值高"],
    cons: ["没有潜望长焦", "价格偏高"],
    priceHistory: [
      { month: "2025-12", price: 5799 }, { month: "2026-01", price: 5599 },
      { month: "2026-02", price: 5299 }, { month: "2026-03", price: 5299 },
      { month: "2026-04", price: 5299 }, { month: "2026-05", price: 5299 }
    ],
    reviews: { total: 38000, rating: 4.5, url: "https://www.example.com/reviews/findx8pro" }
  },

  // ==================== vivo ====================
  {
    id: 15,
    brand: "vivo",
    model: "vivo X200 Ultra",
    releaseDate: "2025-10",
    price: 7299,
    marketPrice: 7299,
    sales: 145000,
    score: 92,
    jdSkuId: 10000000015,
    rank: 9,
    image: "https://placeholder.pics/svg/300x400/4A00FF/FFFFFF/vivo%20X200%20Ultra",
    specs: {
      processor: "骁龙 8 Elite 2",
      ram: "16GB",
      storage: "512GB",
      screen: "6.78英寸 AMOLED 120Hz",
      screenSize: "6.78",
      battery: "6000mAh",
      camera: "5000万像素1英寸主摄+5000万超广角+2亿像素潜望长焦",
      cameraMP: 50,
      charging: "120W"
    },
    tags: ["旗舰", "影像", "蔡司"],
    pros: ["蔡司影像色彩独特", "2亿像素长焦无敌", "6000mAh大电池"],
    cons: ["系统Funtouch OS有不足", "售后网点较少"],
    priceHistory: [
      { month: "2025-07", price: 7799 }, { month: "2025-08", price: 7599 },
      { month: "2025-09", price: 7499 }, { month: "2025-10", price: 7299 },
      { month: "2025-11", price: 7299 }, { month: "2025-12", price: 7299 }
    ],
    reviews: { total: 30000, rating: 4.7, url: "https://www.example.com/reviews/x200ultra" }
  },
  {
    id: 16,
    brand: "vivo",
    model: "vivo X200 Pro",
    releaseDate: "2025-10",
    price: 4999,
    marketPrice: 4999,
    sales: 268000,
    score: 87,
    jdSkuId: 10000000016,
    rank: 16,
    image: "https://placeholder.pics/svg/300x400/4A00FF/FFFFFF/vivo%20X200%20Pro",
    specs: {
      processor: "骁龙 8 Elite 2",
      ram: "12GB",
      storage: "256GB",
      screen: "6.78英寸 AMOLED 120Hz",
      screenSize: "6.78",
      battery: "5800mAh",
      camera: "5000万像素主摄+5000万超广角+5000万长焦",
      cameraMP: 50,
      charging: "100W"
    },
    tags: ["旗舰", "蔡司"],
    pros: ["蔡司影像出色", "续航很好", "性价比不错"],
    cons: ["没有2亿像素长焦"],
    priceHistory: [
      { month: "2025-07", price: 5499 }, { month: "2025-08", price: 5299 },
      { month: "2025-09", price: 5199 }, { month: "2025-10", price: 4999 },
      { month: "2025-11", price: 4999 }, { month: "2025-12", price: 4999 }
    ],
    reviews: { total: 48000, rating: 4.5, url: "https://www.example.com/reviews/x200pro" }
  },

  // ==================== 荣耀 ====================
  {
    id: 17,
    brand: "荣耀",
    model: "荣耀 Magic7 Pro",
    releaseDate: "2025-11",
    price: 5699,
    marketPrice: 5699,
    sales: 178000,
    score: 88,
    jdSkuId: 10000000017,
    rank: 17,
    image: "https://placeholder.pics/svg/300x400/FF0000/FFFFFF/Honor%20Magic7%20Pro",
    specs: {
      processor: "骁龙 8 Elite 2",
      ram: "12GB",
      storage: "256GB",
      screen: "6.82英寸 OLED 120Hz",
      screenSize: "6.82",
      battery: "5850mAh",
      camera: "5000万像素主摄+5000万超广角+1.8亿像素潜望长焦",
      cameraMP: 50,
      charging: "100W"
    },
    tags: ["旗舰", "影像"],
    pros: ["护眼屏幕业内领先", "1.8亿像素长焦强大", "青海湖电池续航好"],
    cons: ["MagicOS广告较多", "品牌影响力不及华为"],
    priceHistory: [
      { month: "2025-09", price: 6199 }, { month: "2025-10", price: 5999 },
      { month: "2025-11", price: 5699 }, { month: "2025-12", price: 5699 },
      { month: "2026-01", price: 5699 }, { month: "2026-02", price: 5699 }
    ],
    reviews: { total: 32000, rating: 4.6, url: "https://www.example.com/reviews/magic7pro" }
  },
  {
    id: 18,
    brand: "荣耀",
    model: "荣耀 Magic7",
    releaseDate: "2025-11",
    price: 4499,
    marketPrice: 4499,
    sales: 245000,
    score: 85,
    jdSkuId: 10000000018,
    rank: 20,
    image: "https://placeholder.pics/svg/300x400/FF0000/FFFFFF/Honor%20Magic7",
    specs: {
      processor: "骁龙 8 Elite 2",
      ram: "12GB",
      storage: "256GB",
      screen: "6.78英寸 OLED 120Hz",
      screenSize: "6.78",
      battery: "5650mAh",
      camera: "5000万像素主摄+5000万超广角+5000万长焦",
      cameraMP: 50,
      charging: "100W"
    },
    tags: ["旗舰"],
    pros: ["护眼屏领先", "骁龙8 Elite 2性能好", "价格合理"],
    cons: ["没有潜望长焦", "系统优化一般"],
    priceHistory: [
      { month: "2025-09", price: 4999 }, { month: "2025-10", price: 4799 },
      { month: "2025-11", price: 4499 }, { month: "2025-12", price: 4499 },
      { month: "2026-01", price: 4499 }, { month: "2026-02", price: 4499 }
    ],
    reviews: { total: 42000, rating: 4.4, url: "https://www.example.com/reviews/magic7" }
  },

  // ==================== 一加 ====================
  {
    id: 19,
    brand: "一加",
    model: "一加 14",
    releaseDate: "2026-01",
    price: 4299,
    marketPrice: 4299,
    sales: 195000,
    score: 88,
    jdSkuId: 10000000019,
    rank: 18,
    image: "https://placeholder.pics/svg/300x400/FF4444/FFFFFF/OnePlus%2014",
    specs: {
      processor: "骁龙 8 Elite 2",
      ram: "12GB",
      storage: "256GB",
      screen: "6.82英寸 AMOLED 120Hz",
      screenSize: "6.82",
      battery: "6100mAh",
      camera: "5000万像素主摄+5000万超广角+5000万长焦",
      cameraMP: 50,
      charging: "120W"
    },
    tags: ["旗舰", "性能"],
    pros: ["6100mAh超大电池", "120W快充速度顶级", "ColorOS系统流畅"],
    cons: ["拍照不如顶级影像旗舰", "品牌知名度不够"],
    priceHistory: [
      { month: "2025-11", price: 4799 }, { month: "2025-12", price: 4599 },
      { month: "2026-01", price: 4299 }, { month: "2026-02", price: 4299 },
      { month: "2026-03", price: 4299 }, { month: "2026-04", price: 4299 }
    ],
    reviews: { total: 35000, rating: 4.6, url: "https://www.example.com/reviews/oneplus14" }
  },
  {
    id: 20,
    brand: "一加",
    model: "一加 Ace 6 Pro",
    releaseDate: "2026-04",
    price: 2999,
    marketPrice: 2999,
    sales: 385000,
    score: 85,
    jdSkuId: 10000000020,
    rank: 21,
    image: "https://placeholder.pics/svg/300x400/FF4444/FFFFFF/Ace%206%20Pro",
    specs: {
      processor: "骁龙 8 Gen 4",
      ram: "12GB",
      storage: "256GB",
      screen: "6.74英寸 AMOLED 120Hz",
      screenSize: "6.74",
      battery: "5500mAh",
      camera: "5000万像素主摄+800万超广角+200万微距",
      cameraMP: 50,
      charging: "100W"
    },
    tags: ["次旗舰", "性能"],
    pros: ["性价比极高", "骁龙8 Gen 4性能好", "100W快充"],
    cons: ["拍照一般", "塑料边框质感差"],
    priceHistory: [
      { month: "2026-02", price: 3299 }, { month: "2026-03", price: 3199 },
      { month: "2026-04", price: 2999 }, { month: "2026-05", price: 2999 },
      { month: "2026-06", price: 2999 }, { month: "2026-07", price: 2999 }
    ],
    reviews: { total: 52000, rating: 4.4, url: "https://www.example.com/reviews/ace6pro" }
  },

  // ==================== 真我 ====================
  {
    id: 21,
    brand: "真我",
    model: "真我 GT8 Pro",
    releaseDate: "2026-01",
    price: 3599,
    marketPrice: 3599,
    sales: 225000,
    score: 86,
    jdSkuId: 10000000021,
    rank: 19,
    image: "https://placeholder.pics/svg/300x400/FFA500/FFFFFF/GT8%20Pro",
    specs: {
      processor: "骁龙 8 Elite 2",
      ram: "12GB",
      storage: "256GB",
      screen: "6.78英寸 AMOLED 144Hz",
      screenSize: "6.78",
      battery: "6200mAh",
      camera: "5000万像素主摄+5000万超广角+5000万长焦",
      cameraMP: 50,
      charging: "150W"
    },
    tags: ["旗舰", "性能"],
    pros: ["150W快充速度最快", "6200mAh超大电池", "144Hz电竞屏"],
    cons: ["拍照优化一般", "系统更新慢"],
    priceHistory: [
      { month: "2025-11", price: 3999 }, { month: "2025-12", price: 3799 },
      { month: "2026-01", price: 3599 }, { month: "2026-02", price: 3599 },
      { month: "2026-03", price: 3599 }, { month: "2026-04", price: 3599 }
    ],
    reviews: { total: 28000, rating: 4.5, url: "https://www.example.com/reviews/gt8pro" }
  },

  // ==================== 红米 ====================
  {
    id: 22,
    brand: "红米",
    model: "Redmi K80 Pro",
    releaseDate: "2025-11",
    price: 3299,
    marketPrice: 3299,
    sales: 520000,
    score: 90,
    jdSkuId: 10000000022,
    rank: 22,
    image: "https://placeholder.pics/svg/300x400/FF6900/FFFFFF/Redmi%20K80%20Pro",
    specs: {
      processor: "骁龙 8 Elite 2",
      ram: "12GB",
      storage: "256GB",
      screen: "6.67英寸 AMOLED 120Hz",
      screenSize: "6.67",
      battery: "6000mAh",
      camera: "5000万像素主摄+5000万超广角+5000万长焦",
      cameraMP: 50,
      charging: "120W"
    },
    tags: ["次旗舰", "性价比"],
    pros: ["骁龙8 Elite 2性价比极高", "6000mAh大电池", "120W快充"],
    cons: ["拍照一般", "红米品牌定位低"],
    priceHistory: [
      { month: "2025-09", price: 3699 }, { month: "2025-10", price: 3499 },
      { month: "2025-11", price: 3299 }, { month: "2025-12", price: 3299 },
      { month: "2026-01", price: 3299 }, { month: "2026-02", price: 3299 }
    ],
    reviews: { total: 86000, rating: 4.5, url: "https://www.example.com/reviews/k80pro" }
  },
  {
    id: 23,
    brand: "红米",
    model: "Redmi K80",
    releaseDate: "2025-11",
    price: 2499,
    marketPrice: 2499,
    sales: 680000,
    score: 88,
    jdSkuId: 10000000023,
    rank: 23,
    image: "https://placeholder.pics/svg/300x400/FF6900/FFFFFF/Redmi%20K80",
    specs: {
      processor: "骁龙 8 Gen 4",
      ram: "12GB",
      storage: "256GB",
      screen: "6.67英寸 AMOLED 120Hz",
      screenSize: "6.67",
      battery: "5800mAh",
      camera: "5000万像素主摄+800万超广角+200万微距",
      cameraMP: 50,
      charging: "90W"
    },
    tags: ["性价比", "中端"],
    pros: ["千元机价位旗舰芯", "5800mAh大电池", "销量火爆"],
    cons: ["拍照凑数", "质感一般"],
    priceHistory: [
      { month: "2025-09", price: 2799 }, { month: "2025-10", price: 2699 },
      { month: "2025-11", price: 2499 }, { month: "2025-12", price: 2499 },
      { month: "2026-01", price: 2499 }, { month: "2026-02", price: 2499 }
    ],
    reviews: { total: 110000, rating: 4.4, url: "https://www.example.com/reviews/k80" }
  },
  {
    id: 24,
    brand: "红米",
    model: "Redmi Note 15 Pro+",
    releaseDate: "2026-03",
    price: 1999,
    marketPrice: 1999,
    sales: 890000,
    score: 86,
    jdSkuId: 10000000024,
    rank: 24,
    image: "https://placeholder.pics/svg/300x400/FF6900/FFFFFF/Note%2015%20Pro%2B",
    specs: {
      processor: "天玑 8400",
      ram: "12GB",
      storage: "256GB",
      screen: "6.67英寸 AMOLED 120Hz",
      screenSize: "6.67",
      battery: "5500mAh",
      camera: "2亿像素主摄+800万超广角+200万微距",
      cameraMP: 200,
      charging: "67W"
    },
    tags: ["中端", "性价比"],
    pros: ["2亿像素同价位无敌", "5500mAh大电池", "1999起真香"],
    cons: ["天玑芯片游戏略弱", "67W充电不够快"],
    priceHistory: [
      { month: "2026-01", price: 2299 }, { month: "2026-02", price: 2199 },
      { month: "2026-03", price: 1999 }, { month: "2026-04", price: 1999 },
      { month: "2026-05", price: 1999 }, { month: "2026-06", price: 1999 }
    ],
    reviews: { total: 135000, rating: 4.3, url: "https://www.example.com/reviews/note15proplus" }
  },

  // ==================== iQOO ====================
  {
    id: 25,
    brand: "iQOO",
    model: "iQOO 15 Pro",
    releaseDate: "2026-04",
    price: 4599,
    marketPrice: 4599,
    sales: 185000,
    score: 87,
    jdSkuId: 10000000025,
    rank: 25,
    image: "https://placeholder.pics/svg/300x400/1E90FF/FFFFFF/iQOO%2015%20Pro",
    specs: {
      processor: "骁龙 8 Elite 2",
      ram: "12GB",
      storage: "256GB",
      screen: "6.78英寸 AMOLED 144Hz",
      screenSize: "6.78",
      battery: "5800mAh",
      camera: "5000万像素主摄+5000万超广角+5000万长焦",
      cameraMP: 50,
      charging: "120W"
    },
    tags: ["旗舰", "游戏", "性能"],
    pros: ["144Hz电竞屏游戏体验好", "自研电竞芯片加持", "120W快充"],
    cons: ["拍照中规中矩", "系统广告较多"],
    priceHistory: [
      { month: "2026-02", price: 4999 }, { month: "2026-03", price: 4799 },
      { month: "2026-04", price: 4599 }, { month: "2026-05", price: 4599 },
      { month: "2026-06", price: 4599 }, { month: "2026-07", price: 4599 }
    ],
    reviews: { total: 32000, rating: 4.5, url: "https://www.example.com/reviews/iqoo15pro" }
  },
  {
    id: 26,
    brand: "iQOO",
    model: "iQOO 15",
    releaseDate: "2026-04",
    price: 3499,
    marketPrice: 3499,
    sales: 298000,
    score: 85,
    jdSkuId: 10000000026,
    rank: 26,
    image: "https://placeholder.pics/svg/300x400/1E90FF/FFFFFF/iQOO%2015",
    specs: {
      processor: "骁龙 8 Elite 2",
      ram: "12GB",
      storage: "256GB",
      screen: "6.78英寸 AMOLED 144Hz",
      screenSize: "6.78",
      battery: "5500mAh",
      camera: "5000万像素主摄+5000万超广角",
      cameraMP: 50,
      charging: "120W"
    },
    tags: ["次旗舰", "游戏"],
    pros: ["骁龙8 Elite 2最低价之一", "144Hz电竞屏", "120W快充"],
    cons: ["没有长焦镜头", "塑料中框"],
    priceHistory: [
      { month: "2026-02", price: 3899 }, { month: "2026-03", price: 3699 },
      { month: "2026-04", price: 3499 }, { month: "2026-05", price: 3499 },
      { month: "2026-06", price: 3499 }, { month: "2026-07", price: 3499 }
    ],
    reviews: { total: 48000, rating: 4.4, url: "https://www.example.com/reviews/iqoo15" }
  },

  // ==================== 更多手机补充 ====================
  {
    id: 27,
    brand: "华为",
    model: "Huawei Nova 14 Ultra",
    releaseDate: "2025-12",
    price: 4499,
    marketPrice: 4499,
    sales: 210000,
    score: 84,
    jdSkuId: 10000000027,
    rank: 27,
    image: "https://placeholder.pics/svg/300x400/165DFF/FFFFFF/Nova%2014%20Ultra",
    specs: {
      processor: "麒麟 9000S",
      ram: "12GB",
      storage: "256GB",
      screen: "6.76英寸 OLED 120Hz",
      screenSize: "6.76",
      battery: "4900mAh",
      camera: "5000万像素主摄+5000万超广角+5000万长焦",
      cameraMP: 50,
      charging: "100W"
    },
    tags: ["中高端", "影像"],
    pros: ["自拍效果出色", "轻薄手感好", "鸿蒙生态"],
    cons: ["麒麟9000S性能一般", "电池偏小"],
    priceHistory: [
      { month: "2025-10", price: 4999 }, { month: "2025-11", price: 4799 },
      { month: "2025-12", price: 4499 }, { month: "2026-01", price: 4499 },
      { month: "2026-02", price: 4499 }, { month: "2026-03", price: 4499 }
    ],
    reviews: { total: 35000, rating: 4.3, url: "https://www.example.com/reviews/nova14ultra" }
  },
  {
    id: 28,
    brand: "苹果",
    model: "iPhone SE 5",
    releaseDate: "2026-03",
    price: 3799,
    marketPrice: 3799,
    sales: 450000,
    score: 82,
    jdSkuId: 10000000028,
    rank: 28,
    image: "https://placeholder.pics/svg/300x400/000000/FFFFFF/iPhone%20SE%205",
    specs: {
      processor: "A19",
      ram: "6GB",
      storage: "128GB",
      screen: "4.7英寸 LCD 60Hz",
      screenSize: "4.7",
      battery: "3200mAh",
      camera: "4800万像素单摄",
      cameraMP: 48,
      charging: "20W"
    },
    tags: ["中端", "苹果", "小屏"],
    pros: ["最便宜的A19芯片手机", "iOS生态", "小屏爱好者福音"],
    cons: ["屏幕小且只有60Hz", "续航差", "单摄拍照一般"],
    priceHistory: [
      { month: "2026-01", price: 3999 }, { month: "2026-02", price: 3899 },
      { month: "2026-03", price: 3799 }, { month: "2026-04", price: 3799 },
      { month: "2026-05", price: 3799 }, { month: "2026-06", price: 3799 }
    ],
    reviews: { total: 72000, rating: 4.2, url: "https://www.example.com/reviews/iphonese5" }
  },
  {
    id: 29,
    brand: "OPPO",
    model: "OPPO Reno14 Pro+",
    releaseDate: "2026-05",
    price: 3799,
    marketPrice: 3799,
    sales: 276000,
    score: 83,
    jdSkuId: 10000000029,
    rank: 29,
    image: "https://placeholder.pics/svg/300x400/008000/FFFFFF/Reno14%20Pro%2B",
    specs: {
      processor: "天玑 9300+",
      ram: "12GB",
      storage: "256GB",
      screen: "6.7英寸 AMOLED 120Hz",
      screenSize: "6.7",
      battery: "5000mAh",
      camera: "5000万像素主摄+5000万超广角+5000万长焦",
      cameraMP: 50,
      charging: "80W"
    },
    tags: ["中高端", "影像", "轻薄"],
    pros: ["轻薄颜值高", "自拍效果出色", "人像模式优秀"],
    cons: ["天玑芯片不如骁龙", "80W充电偏慢"],
    priceHistory: [
      { month: "2026-03", price: 4199 }, { month: "2026-04", price: 3999 },
      { month: "2026-05", price: 3799 }, { month: "2026-06", price: 3799 },
      { month: "2026-07", price: 3799 }, { month: "2026-08", price: 3799 }
    ],
    reviews: { total: 42000, rating: 4.3, url: "https://www.example.com/reviews/reno14proplus" }
  },
  {
    id: 30,
    brand: "vivo",
    model: "vivo S20 Pro",
    releaseDate: "2025-12",
    price: 3299,
    marketPrice: 3299,
    sales: 320000,
    score: 82,
    jdSkuId: 10000000030,
    rank: 30,
    image: "https://placeholder.pics/svg/300x400/4A00FF/FFFFFF/S20%20Pro",
    specs: {
      processor: "天玑 9300",
      ram: "12GB",
      storage: "256GB",
      screen: "6.78英寸 AMOLED 120Hz",
      screenSize: "6.78",
      battery: "4800mAh",
      camera: "5000万像素主摄+5000万超广角+5000万长焦",
      cameraMP: 50,
      charging: "80W"
    },
    tags: ["中高端", "影像", "轻薄"],
    pros: ["自拍美颜效果一流", "轻薄手感好", "蔡司人像"],
    cons: ["天玑芯片性能一般", "电池较小"],
    priceHistory: [
      { month: "2025-10", price: 3699 }, { month: "2025-11", price: 3499 },
      { month: "2025-12", price: 3299 }, { month: "2026-01", price: 3299 },
      { month: "2026-02", price: 3299 }, { month: "2026-03", price: 3299 }
    ],
    reviews: { total: 52000, rating: 4.3, url: "https://www.example.com/reviews/s20pro" }
  },
  {
    id: 31,
    brand: "荣耀",
    model: "荣耀 500",
    releaseDate: "2026-02",
    price: 2599,
    marketPrice: 2599,
    sales: 380000,
    score: 80,
    jdSkuId: 10000000031,
    rank: 31,
    image: "https://placeholder.pics/svg/300x400/FF0000/FFFFFF/Honor%20500",
    specs: {
      processor: "骁龙 8 Gen 4",
      ram: "12GB",
      storage: "256GB",
      screen: "6.7英寸 OLED 120Hz",
      screenSize: "6.7",
      battery: "5300mAh",
      camera: "5000万像素主摄+1200万超广角",
      cameraMP: 50,
      charging: "66W"
    },
    tags: ["中端", "性价比"],
    pros: ["骁龙8 Gen 4中端机", "护眼屏", "续航不错"],
    cons: ["拍照一般", "66W充电不够快"],
    priceHistory: [
      { month: "2025-12", price: 2899 }, { month: "2026-01", price: 2799 },
      { month: "2026-02", price: 2599 }, { month: "2026-03", price: 2599 },
      { month: "2026-04", price: 2599 }, { month: "2026-05", price: 2599 }
    ],
    reviews: { total: 58000, rating: 4.2, url: "https://www.example.com/reviews/honor500" }
  },
  {
    id: 32,
    brand: "小米",
    model: "小米 Civi 5 Pro",
    releaseDate: "2026-04",
    price: 2999,
    marketPrice: 2999,
    sales: 245000,
    score: 81,
    jdSkuId: 10000000032,
    rank: 32,
    image: "https://placeholder.pics/svg/300x400/FF6900/FFFFFF/Civi%205%20Pro",
    specs: {
      processor: "骁龙 8 Gen 4",
      ram: "12GB",
      storage: "256GB",
      screen: "6.55英寸 AMOLED 120Hz",
      screenSize: "6.55",
      battery: "4700mAh",
      camera: "5000万像素主摄+5000万超广角+5000万长焦",
      cameraMP: 50,
      charging: "67W"
    },
    tags: ["中高端", "影像", "轻薄"],
    pros: ["轻薄高颜值", "自拍效果优秀", "徕卡人像"],
    cons: ["电池偏小", "67W充电不够快"],
    priceHistory: [
      { month: "2026-02", price: 3299 }, { month: "2026-03", price: 3199 },
      { month: "2026-04", price: 2999 }, { month: "2026-05", price: 2999 },
      { month: "2026-06", price: 2999 }, { month: "2026-07", price: 2999 }
    ],
    reviews: { total: 38000, rating: 4.3, url: "https://www.example.com/reviews/civi5pro" }
  },
  {
    id: 33,
    brand: "华为",
    model: "Huawei Pura 80",
    releaseDate: "2025-09",
    price: 4999,
    marketPrice: 4999,
    sales: 198000,
    score: 85,
    jdSkuId: 10000000033,
    rank: 33,
    image: "https://placeholder.pics/svg/300x400/165DFF/FFFFFF/Pura%2080",
    specs: {
      processor: "麒麟 9010",
      ram: "12GB",
      storage: "256GB",
      screen: "6.6英寸 OLED 120Hz",
      screenSize: "6.6",
      battery: "4900mAh",
      camera: "5000万像素主摄+4000万超广角",
      cameraMP: 50,
      charging: "66W"
    },
    tags: ["标准版", "影像"],
    pros: ["麒麟9010日常使用流畅", "鸿蒙生态", "拍照出色"],
    cons: ["没有长焦", "66W充电一般"],
    priceHistory: [
      { month: "2025-04", price: 5499 }, { month: "2025-05", price: 5299 },
      { month: "2025-06", price: 5199 }, { month: "2025-07", price: 5099 },
      { month: "2025-08", price: 4999 }, { month: "2025-09", price: 4999 }
    ],
    reviews: { total: 29000, rating: 4.4, url: "https://www.example.com/reviews/pura80" }
  },
  {
    id: 34,
    brand: "苹果",
    model: "iPhone 17 Plus",
    releaseDate: "2025-09",
    price: 6999,
    marketPrice: 6999,
    sales: 380000,
    score: 86,
    jdSkuId: 10000000034,
    rank: 34,
    image: "https://placeholder.pics/svg/300x400/000000/FFFFFF/iPhone%2017%20Plus",
    specs: {
      processor: "A19",
      ram: "8GB",
      storage: "128GB",
      screen: "6.7英寸 OLED 60Hz",
      screenSize: "6.7",
      battery: "4600mAh",
      camera: "4800万像素主摄+1200万超广角",
      cameraMP: 48,
      charging: "30W"
    },
    tags: ["大屏", "苹果"],
    pros: ["大屏iPhone入门", "A19芯片流畅", "续航比标准版好"],
    cons: ["60Hz屏幕", "没有长焦", "充电慢"],
    priceHistory: [
      { month: "2025-04", price: 7499 }, { month: "2025-05", price: 7299 },
      { month: "2025-06", price: 7199 }, { month: "2025-07", price: 7099 },
      { month: "2025-08", price: 6999 }, { month: "2025-09", price: 6999 }
    ],
    reviews: { total: 65000, rating: 4.3, url: "https://www.example.com/reviews/iphone17plus" }
  },
  {
    id: 35,
    brand: "红米",
    model: "Redmi Note 15 Pro",
    releaseDate: "2026-03",
    price: 1699,
    marketPrice: 1699,
    sales: 920000,
    score: 83,
    jdSkuId: 10000000035,
    rank: 35,
    image: "https://placeholder.pics/svg/300x400/FF6900/FFFFFF/Note%2015%20Pro",
    specs: {
      processor: "天玑 8300",
      ram: "12GB",
      storage: "256GB",
      screen: "6.67英寸 AMOLED 120Hz",
      screenSize: "6.67",
      battery: "5200mAh",
      camera: "1.08亿像素主摄+800万超广角+200万微距",
      cameraMP: 108,
      charging: "67W"
    },
    tags: ["中端", "性价比"],
    pros: ["价格亲民", "1.08亿像素拍照好", "5200mAh大电池"],
    cons: ["天玑芯片不如骁龙", "塑料机身"],
    priceHistory: [
      { month: "2026-01", price: 1899 }, { month: "2026-02", price: 1799 },
      { month: "2026-03", price: 1699 }, { month: "2026-04", price: 1699 },
      { month: "2026-05", price: 1699 }, { month: "2026-06", price: 1699 }
    ],
    reviews: { total: 142000, rating: 4.2, url: "https://www.example.com/reviews/note15pro" }
  },

  // ==================== 新品牌：三星 ====================
  {
    id: 36, brand: "三星", model: "Samsung Galaxy S25 Ultra", releaseDate: "2025-02", price: 9699, marketPrice: 9699, sales: 185000, score: 91,
    jdSkuId: 10000000036, image: "",
    specs: { processor: "骁龙 8 Elite", ram: "12GB", storage: "256GB", screen: "6.9英寸 AMOLED 120Hz", screenSize: "6.9", battery: "5000mAh", camera: "2亿像素主摄+5000万超广角+5000万长焦+5000万潜望", cameraMP: 200, charging: "45W" },
    tags: ["旗舰", "影像", "商务"], pros: ["S Pen手写体验优秀", "屏幕素质全球顶级", "长焦拍摄能力强"], cons: ["充电速度慢", "One UI本地化不足"],
    priceHistory: [{month:"2025-01",price:10999},{month:"2025-02",price:10699},{month:"2025-03",price:9999},{month:"2025-04",price:9699},{month:"2025-05",price:9699},{month:"2025-06",price:9699}],
    reviews: { total: 42000, rating: 4.7, url: "https://www.example.com/reviews/s25ultra" },
    jdUrl: "https://search.jd.com/Search?keyword=Samsung+Galaxy+S25+Ultra"
  },
  {
    id: 37, brand: "三星", model: "Samsung Galaxy S25+", releaseDate: "2025-02", price: 6999, marketPrice: 6999, sales: 220000, score: 87,
    jdSkuId: 10000000037, image: "",
    specs: { processor: "骁龙 8 Elite", ram: "12GB", storage: "256GB", screen: "6.7英寸 AMOLED 120Hz", screenSize: "6.7", battery: "4900mAh", camera: "5000万像素主摄+5000万超广角+5000万长焦", cameraMP: 50, charging: "45W" },
    tags: ["旗舰", "屏幕"], pros: ["屏幕显示效果极佳", "轻薄手感好", "One UI简洁流畅"], cons: ["充电慢", "续航一般"],
    priceHistory: [{month:"2025-01",price:7999},{month:"2025-02",price:7699},{month:"2025-03",price:7299},{month:"2025-04",price:6999},{month:"2025-05",price:6999},{month:"2025-06",price:6999}],
    reviews: { total: 38000, rating: 4.5, url: "https://www.example.com/reviews/s25plus" },
    jdUrl: "https://search.jd.com/Search?keyword=Samsung+Galaxy+S25+Plus"
  },
  {
    id: 38, brand: "三星", model: "Samsung Galaxy Z Fold 7", releaseDate: "2025-08", price: 14999, marketPrice: 14999, sales: 85000, score: 85,
    jdSkuId: 10000000038, image: "",
    specs: { processor: "骁龙 8 Elite 2", ram: "12GB", storage: "512GB", screen: "7.6英寸折叠 AMOLED 120Hz", screenSize: "7.6", battery: "4800mAh", camera: "5000万像素主摄+5000万超广角+5000万长焦", cameraMP: 50, charging: "25W" },
    tags: ["折叠屏", "旗舰", "商务"], pros: ["折叠大屏生产力强", "铰链工艺顶级", "IP48防水"], cons: ["价格极高", "充电慢", "折痕明显"],
    priceHistory: [{month:"2025-06",price:15999},{month:"2025-07",price:15499},{month:"2025-08",price:14999},{month:"2025-09",price:14999},{month:"2025-10",price:14999},{month:"2025-11",price:14999}],
    reviews: { total: 18000, rating: 4.4, url: "https://www.example.com/reviews/zfold7" },
    jdUrl: "https://search.jd.com/Search?keyword=Samsung+Galaxy+Z+Fold+7"
  },

  // ==================== 新品牌：魅族 ====================
  {
    id: 39, brand: "魅族", model: "魅族 22 Pro", releaseDate: "2026-04", price: 4299, marketPrice: 4299, sales: 98000, score: 84,
    jdSkuId: 10000000039, image: "",
    specs: { processor: "骁龙 8 Elite 2", ram: "12GB", storage: "256GB", screen: "6.79英寸 AMOLED 120Hz", screenSize: "6.79", battery: "5500mAh", camera: "5000万像素主摄+5000万超广角+5000万长焦", cameraMP: 50, charging: "80W" },
    tags: ["旗舰", "Flyme"], pros: ["Flyme系统流畅无广告", "白色面板颜值高", "mBack交互好用"], cons: ["品牌小众售后少", "拍照优化一般"],
    priceHistory: [{month:"2026-02",price:4799},{month:"2026-03",price:4599},{month:"2026-04",price:4299},{month:"2026-05",price:4299},{month:"2026-06",price:4299},{month:"2026-07",price:4299}],
    reviews: { total: 15000, rating: 4.5, url: "https://www.example.com/reviews/meizu22pro" },
    jdUrl: "https://search.jd.com/Search?keyword=魅族22+Pro"
  },
  {
    id: 40, brand: "魅族", model: "魅族 22", releaseDate: "2026-04", price: 3299, marketPrice: 3299, sales: 135000, score: 82,
    jdSkuId: 10000000040, image: "",
    specs: { processor: "骁龙 8 Elite 2", ram: "12GB", storage: "256GB", screen: "6.79英寸 AMOLED 120Hz", screenSize: "6.79", battery: "5200mAh", camera: "5000万像素主摄+5000万超广角", cameraMP: 50, charging: "67W" },
    tags: ["性价比", "Flyme"], pros: ["Flyme系统体验好", "性价比不错", "白色面板独特"], cons: ["没有长焦", "品牌影响力弱"],
    priceHistory: [{month:"2026-02",price:3699},{month:"2026-03",price:3499},{month:"2026-04",price:3299},{month:"2026-05",price:3299},{month:"2026-06",price:3299},{month:"2026-07",price:3299}],
    reviews: { total: 22000, rating: 4.3, url: "https://www.example.com/reviews/meizu22" },
    jdUrl: "https://search.jd.com/Search?keyword=魅族22"
  },

  // ==================== 新品牌：努比亚 ====================
  {
    id: 41, brand: "努比亚", model: "努比亚 Z70 Ultra", releaseDate: "2025-12", price: 4599, marketPrice: 4599, sales: 88000, score: 83,
    jdSkuId: 10000000041, image: "",
    specs: { processor: "骁龙 8 Elite 2", ram: "12GB", storage: "256GB", screen: "6.85英寸 AMOLED 120Hz", screenSize: "6.85", battery: "6000mAh", camera: "5000万像素主摄+5000万超广角+5000万潜望长焦", cameraMP: 50, charging: "120W" },
    tags: ["旗舰", "影像", "真全面屏"], pros: ["真全面屏无挖孔", "6000mAh大电池", "120W快充"], cons: ["系统优化一般", "品牌知名度低"],
    priceHistory: [{month:"2025-10",price:4999},{month:"2025-11",price:4799},{month:"2025-12",price:4599},{month:"2026-01",price:4599},{month:"2026-02",price:4599},{month:"2026-03",price:4599}],
    reviews: { total: 12000, rating: 4.4, url: "https://www.example.com/reviews/nubiaz70ultra" },
    jdUrl: "https://search.jd.com/Search?keyword=努比亚Z70+Ultra"
  },

  // ==================== 新品牌：Google ====================
  {
    id: 42, brand: "Google", model: "Google Pixel 10 Pro", releaseDate: "2025-10", price: 7999, marketPrice: 7999, sales: 65000, score: 86,
    jdSkuId: 10000000042, image: "",
    specs: { processor: "Tensor G5", ram: "12GB", storage: "256GB", screen: "6.7英寸 OLED 120Hz", screenSize: "6.7", battery: "4800mAh", camera: "5000万像素主摄+4800万超广角+4800万长焦", cameraMP: 50, charging: "30W" },
    tags: ["旗舰", "影像", "原生Android"], pros: ["原生Android体验最佳", "Google相册AI编辑强大", "拍照算法一流"], cons: ["国内无行货", "充电慢", "Tensor芯片性能一般"],
    priceHistory: [{month:"2025-08",price:8999},{month:"2025-09",price:8499},{month:"2025-10",price:7999},{month:"2025-11",price:7999},{month:"2025-12",price:7999},{month:"2026-01",price:7999}],
    reviews: { total: 8000, rating: 4.6, url: "https://www.example.com/reviews/pixel10pro" },
    jdUrl: "https://search.jd.com/Search?keyword=Google+Pixel+10+Pro"
  },

  // ==================== 千元以下手机 ====================
  {
    id: 43, brand: "红米", model: "Redmi Note 15", releaseDate: "2026-03", price: 999, marketPrice: 999, sales: 1250000, score: 80,
    jdSkuId: 10000000043, image: "",
    specs: { processor: "天玑 8300", ram: "8GB", storage: "128GB", screen: "6.67英寸 AMOLED 120Hz", screenSize: "6.67", battery: "5000mAh", camera: "6400万像素主摄+800万超广角", cameraMP: 64, charging: "33W" },
    tags: ["千元机", "性价比"], pros: ["999元价格极低", "5000mAh大电池", "日常使用流畅"], cons: ["拍照一般", "充电慢"],
    priceHistory: [{month:"2026-01",price:1199},{month:"2026-02",price:1099},{month:"2026-03",price:999},{month:"2026-04",price:999},{month:"2026-05",price:999},{month:"2026-06",price:999}],
    reviews: { total: 180000, rating: 4.1, url: "https://www.example.com/reviews/note15" },
    jdUrl: "https://search.jd.com/Search?keyword=Redmi+Note+15"
  },
  {
    id: 44, brand: "真我", model: "真我 GT Neo7 SE", releaseDate: "2026-05", price: 899, marketPrice: 899, sales: 680000, score: 78,
    jdSkuId: 10000000044, image: "",
    specs: { processor: "天玑 8400", ram: "8GB", storage: "128GB", screen: "6.67英寸 AMOLED 120Hz", screenSize: "6.67", battery: "5200mAh", camera: "5000万像素主摄", cameraMP: 50, charging: "33W" },
    tags: ["千元机", "性价比"], pros: ["899元极具竞争力", "5200mAh大电池", "天玑8400性能够用"], cons: ["拍照凑数", "充电慢"],
    priceHistory: [{month:"2026-03",price:1099},{month:"2026-04",price:999},{month:"2026-05",price:899},{month:"2026-06",price:899},{month:"2026-07",price:899},{month:"2026-08",price:899}],
    reviews: { total: 95000, rating: 4.0, url: "https://www.example.com/reviews/gtneose" },
    jdUrl: "https://search.jd.com/Search?keyword=真我GT+Neo7+SE"
  },
  {
    id: 45, brand: "红米", model: "Redmi 15C", releaseDate: "2026-04", price: 699, marketPrice: 699, sales: 1560000, score: 76,
    jdSkuId: 10000000045, image: "",
    specs: { processor: "联发科 Helio G99", ram: "6GB", storage: "128GB", screen: "6.74英寸 LCD 90Hz", screenSize: "6.74", battery: "5000mAh", camera: "5000万像素主摄", cameraMP: 50, charging: "18W" },
    tags: ["百元机", "入门"], pros: ["699元价格最低", "5000mAh大电池", "MIUI系统好用"], cons: ["性能弱", "屏幕一般"],
    priceHistory: [{month:"2026-02",price:799},{month:"2026-03",price:749},{month:"2026-04",price:699},{month:"2026-05",price:699},{month:"2026-06",price:699},{month:"2026-07",price:699}],
    reviews: { total: 220000, rating: 3.9, url: "https://www.example.com/reviews/redmi15c" },
    jdUrl: "https://search.jd.com/Search?keyword=Redmi+15C"
  },

  // ==================== 万元以上旗舰 ====================
  {
    id: 46, brand: "华为", model: "Huawei Mate XT 非凡大师", releaseDate: "2025-09", price: 19999, marketPrice: 19999, sales: 65000, score: 88,
    jdSkuId: 10000000046, image: "",
    specs: { processor: "麒麟 9100", ram: "16GB", storage: "512GB", screen: "10.2英寸三折叠 OLED 120Hz", screenSize: "10.2", battery: "5600mAh", camera: "5000万像素主摄+5000万超广角+5000万潜望长焦", cameraMP: 50, charging: "66W" },
    tags: ["折叠屏", "旗舰", "商务", "奢华"], pros: ["全球首款三折叠", "鸿蒙生态极致体验", "商务身份象征"], cons: ["价格极高", "折叠后较厚", "货源紧张"],
    priceHistory: [{month:"2025-07",price:23999},{month:"2025-08",price:21999},{month:"2025-09",price:19999},{month:"2025-10",price:19999},{month:"2025-11",price:19999},{month:"2025-12",price:19999}],
    reviews: { total: 15000, rating: 4.8, url: "https://www.example.com/reviews/matext" },
    jdUrl: "https://search.jd.com/Search?keyword=华为Mate+XT+非凡大师"
  },
  {
    id: 47, brand: "苹果", model: "iPhone 17 Pro Max 1TB", releaseDate: "2025-09", price: 13999, marketPrice: 13999, sales: 120000, score: 87,
    jdSkuId: 10000000047, image: "",
    specs: { processor: "A19 Pro", ram: "8GB", storage: "1TB", screen: "6.9英寸 OLED 120Hz", screenSize: "6.9", battery: "4800mAh", camera: "4800万像素主摄+4800万超广角+4800万长焦", cameraMP: 48, charging: "45W" },
    tags: ["旗舰", "苹果", "顶配"], pros: ["1TB超大存储", "A19 Pro性能最强", "iOS生态"], cons: ["价格昂贵", "充电慢"],
    priceHistory: [{month:"2025-04",price:14999},{month:"2025-05",price:14599},{month:"2025-06",price:14299},{month:"2025-07",price:14199},{month:"2025-08",price:13999},{month:"2025-09",price:13999}],
    reviews: { total: 35000, rating: 4.7, url: "https://www.example.com/reviews/iphone17promax1tb" },
    jdUrl: "https://search.jd.com/Search?keyword=iPhone+17+Pro+Max+1TB"
  },
  {
    id: 48, brand: "小米", model: "小米 MIX Fold 5", releaseDate: "2025-07", price: 10999, marketPrice: 10999, sales: 75000, score: 86,
    jdSkuId: 10000000048, image: "",
    specs: { processor: "骁龙 8 Elite 2", ram: "16GB", storage: "512GB", screen: "8.03英寸折叠 AMOLED 120Hz", screenSize: "8.03", battery: "5700mAh", camera: "5000万像素主摄+5000万超广角+5000万长焦+5000万潜望", cameraMP: 50, charging: "120W" },
    tags: ["折叠屏", "旗舰", "商务"], pros: ["120W快充折叠屏独一份", "徕卡影像出色", "轻薄折叠手感好"], cons: ["价格高", "折痕控制一般"],
    priceHistory: [{month:"2025-05",price:11999},{month:"2025-06",price:11499},{month:"2025-07",price:10999},{month:"2025-08",price:10999},{month:"2025-09",price:10999},{month:"2025-10",price:10999}],
    reviews: { total: 16000, rating: 4.5, url: "https://www.example.com/reviews/mixfold5" },
    jdUrl: "https://search.jd.com/Search?keyword=小米MIX+Fold+5"
  },
  {
    id: 49, brand: "OPPO", model: "OPPO Find N6", releaseDate: "2025-05", price: 9999, marketPrice: 9999, sales: 62000, score: 85,
    jdSkuId: 10000000049, image: "",
    specs: { processor: "骁龙 8 Elite 2", ram: "16GB", storage: "512GB", screen: "7.1英寸折叠 AMOLED 120Hz", screenSize: "7.1", battery: "5200mAh", camera: "5000万像素主摄+5000万超广角+5000万长焦", cameraMP: 50, charging: "100W" },
    tags: ["折叠屏", "旗舰"], pros: ["折叠手感最轻薄", "哈苏影像加持", "100W快充"], cons: ["价格接近万元", "续航一般"],
    priceHistory: [{month:"2025-03",price:10999},{month:"2025-04",price:10499},{month:"2025-05",price:9999},{month:"2025-06",price:9999},{month:"2025-07",price:9999},{month:"2025-08",price:9999}],
    reviews: { total: 11000, rating: 4.5, url: "https://www.example.com/reviews/findn6" },
    jdUrl: "https://search.jd.com/Search?keyword=OPPO+Find+N6"
  },
  {
    id: 50, brand: "华为", model: "Huawei Pura 80 Ultra 典藏版", releaseDate: "2025-09", price: 11999, marketPrice: 11999, sales: 45000, score: 87,
    jdSkuId: 10000000050, image: "",
    specs: { processor: "麒麟 9010", ram: "16GB", storage: "1TB", screen: "6.8英寸 OLED 120Hz", screenSize: "6.8", battery: "5200mAh", camera: "5000万像素1英寸主摄+4000万超广角+5000万长焦+5000万潜望", cameraMP: 50, charging: "100W" },
    tags: ["旗舰", "影像", "典藏"], pros: ["1英寸+潜望双顶级影像", "卫星通信", "典藏版做工极致"], cons: ["价格高达11999", "拍照提升有限"],
    priceHistory: [{month:"2025-04",price:12999},{month:"2025-05",price:12599},{month:"2025-06",price:12299},{month:"2025-07",price:12199},{month:"2025-08",price:11999},{month:"2025-09",price:11999}],
    reviews: { total: 8000, rating: 4.8, url: "https://www.example.com/reviews/pura80ultra" },
    jdUrl: "https://search.jd.com/Search?keyword=华为Pura+80+Ultra+典藏版"
  },
  {
    id: 51, brand: "荣耀", model: "荣耀 Magic V4", releaseDate: "2025-06", price: 8999, marketPrice: 8999, sales: 72000, score: 84,
    jdSkuId: 10000000051, image: "",
    specs: { processor: "骁龙 8 Elite 2", ram: "16GB", storage: "512GB", screen: "7.9英寸折叠 OLED 120Hz", screenSize: "7.9", battery: "5500mAh", camera: "5000万像素主摄+5000万超广角+5000万长焦", cameraMP: 50, charging: "66W" },
    tags: ["折叠屏", "旗舰", "轻薄"], pros: ["展开后最薄折叠屏", "护眼屏领先", "青海湖电池续航好"], cons: ["软件适配一般", "66W充电不够快"],
    priceHistory: [{month:"2025-04",price:9999},{month:"2025-05",price:9499},{month:"2025-06",price:8999},{month:"2025-07",price:8999},{month:"2025-08",price:8999},{month:"2025-09",price:8999}],
    reviews: { total: 14000, rating: 4.4, url: "https://www.example.com/reviews/magicv4" },
    jdUrl: "https://search.jd.com/Search?keyword=荣耀Magic+V4"
  },
  {
    id: 52, brand: "vivo", model: "vivo X Fold 5 Pro", releaseDate: "2025-06", price: 9999, marketPrice: 9999, sales: 55000, score: 85,
    jdSkuId: 10000000052, image: "",
    specs: { processor: "骁龙 8 Elite 2", ram: "16GB", storage: "512GB", screen: "8.03英寸折叠 AMOLED 120Hz", screenSize: "8.03", battery: "5500mAh", camera: "5000万像素主摄+5000万超广角+5000万长焦+5000万潜望", cameraMP: 50, charging: "100W" },
    tags: ["折叠屏", "旗舰", "影像"], pros: ["蔡司全焦段影像", "折痕控制最好", "100W快充"], cons: ["价格高", "品牌溢价"],
    priceHistory: [{month:"2025-04",price:10999},{month:"2025-05",price:10499},{month:"2025-06",price:9999},{month:"2025-07",price:9999},{month:"2025-08",price:9999},{month:"2025-09",price:9999}],
    reviews: { total: 10000, rating: 4.5, url: "https://www.example.com/reviews/xfold5pro" },
    jdUrl: "https://search.jd.com/Search?keyword=vivo+X+Fold+5+Pro"
  }
];

// 按评分分数降序排序（分数越高性价比越高）
phonesData.sort(function(a, b) { return b.score - a.score; });

// 重新分配排名
phonesData.forEach(function(phone, index) {
  phone.rank = index + 1;
});