# 手机性价比对比网站

> 收录2025-2026年35款主流手机，支持多维度筛选、多机对比、价格走势分析，帮你找到性价比最高的手机。

## ✨ 功能特性

### 1. 手机排名展示
- 默认按综合性价比排序，支持一键切换按市场价、月销量、发布时间排序
- 每个手机卡片展示：品牌型号、缩略图、当前价格、月销量、核心配置、性价比评分
- 排名前3的手机使用金、银、铜色奖牌图标标注
- 支持无限滚动加载

### 2. 多维度筛选系统
- **品牌筛选**：华为、苹果、小米、OPPO、vivo、荣耀、一加、真我、红米、iQOO
- **价格区间**：预设区间 + 自定义价格范围
- **组合筛选**：品牌 + 价格多条件组合，结果实时更新

### 3. 多手机对比
- 支持同时选择最多4款手机进行详细对比
- 对比维度：基础信息、核心配置、性能评分、电池续航、摄像头参数、价格走势、优缺点
- 雷达图可视化对比 + 响应式对比表格，差异点高亮

### 4. 手机详情页
- 完整参数表
- ECharts价格历史走势图（近6个月）
- 核心优缺点总结
- 同价位 / 同品牌推荐

### 5. 搜索与导航
- 全局搜索框，支持型号、品牌模糊搜索
- 实时搜索结果下拉
- 固定导航栏 + 底部对比栏

## 🛠️ 技术栈

| 技术 | 说明 |
|------|------|
| HTML5 | 语义化标签，SEO优化 |
| CSS3 | Tailwind CSS v3 (CDN) + 自定义样式 |
| JavaScript | Vanilla JS，零依赖 |
| ECharts 5 | 价格走势图 + 雷达对比图 |
| Font Awesome 6 | 图标库 |

## 📁 项目结构

```
phone-price-comparison/
├── index.html           # 主页面（SPA架构）
├── js/
│   ├── data.js          # 35款手机完整数据
│   ├── main.js          # 核心逻辑（路由/筛选/对比/搜索）
│   └── charts.js        # ECharts图表逻辑
├── vercel.json          # Vercel部署配置
├── package.json
├── .gitignore
└── README.md
```

## 🚀 本地运行

本项目为纯静态网站，无需构建工具：

```bash
# 方式一：直接双击 index.html 打开
# 方式二：使用任何 HTTP 服务器
npx serve .
# 或
python -m http.server 8080
```

访问 `http://localhost:8080` 即可。

## 📤 GitHub 上传步骤

### 1. 创建 GitHub 仓库
1. 登录 [GitHub](https://github.com)
2. 点击右上角 `+` → `New repository`
3. 仓库名称填写 `phone-price-comparison`
4. 选择 `Public`，不要勾选任何初始化选项
5. 点击 `Create repository`

### 2. 上传代码
```bash
# 进入项目目录
cd phone-price-comparison

# 初始化 Git
git init

# 添加文件
git add .

# 首次提交
git commit -m "feat: 手机性价比对比网站"

# 关联远程仓库（替换 YOUR_USERNAME）
git remote add origin https://github.com/YOUR_USERNAME/phone-price-comparison.git

# 推送到 GitHub
git push -u origin main
```

## ▲ Vercel 一键部署

### 方式一：Vercel Dashboard（推荐）

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/phone-price-comparison)

1. 点击上方 Deploy 按钮
2. 使用 GitHub 账号登录 Vercel
3. 选择 `phone-price-comparison` 仓库
4. 框架选择 `Other`
5. 点击 `Deploy` 等待完成
6. 部署完成后即可访问 `https://phone-price-comparison.vercel.app`

### 方式二：Vercel CLI

```bash
# 安装 Vercel CLI
npm install -g vercel

# 登录 Vercel
vercel login

# 部署
cd phone-price-comparison
vercel --prod
```

### 方式三：Import Git Repository
1. 登录 [Vercel Dashboard](https://vercel.com)
2. 点击 `Add New...` → `Project`
3. 导入 `phone-price-comparison` 仓库
4. Framework Preset: `Other`
5. 点击 `Deploy`

## 📊 手机数据更新指南

编辑 `js/data.js` 文件，按以下格式添加手机数据：

```javascript
{
  id: 36,                // 唯一ID，递增
  brand: "华为",          // 品牌名称
  model: "Huawei Mate 80 Pro",  // 型号名称
  releaseDate: "2026-10",        // 发布时间
  price: 6999,           // 当前价格
  marketPrice: 6999,     // 市场价
  sales: 200000,         // 月销量
  score: 90,             // 性价比评分
  rank: 1,               // 排名（自动计算，可忽略）
  image: "https://placeholder.pics/svg/...",  // 图片URL
  specs: {                // 配置参数
    processor: "麒麟 9200",
    ram: "16GB",
    storage: "512GB",
    screen: "6.9英寸 OLED 120Hz",
    screenSize: "6.9",
    battery: "5500mAh",
    camera: "5000万像素主摄+...",
    cameraMP: 50,
    charging: "100W"
  },
  tags: ["旗舰", "影像"],
  pros: ["优点1", "优点2"],
  cons: ["缺点1", "缺点2"],
  priceHistory: [         // 近6个月价格
    { month: "2026-05", price: 7499 },
    { month: "2026-06", price: 7299 },
    { month: "2026-07", price: 6999 }
  ],
  reviews: {
    total: 30000,
    rating: 4.7,
    url: "https://www.example.com/reviews/mate80pro"
  }
}
```

数据添加后：
1. 重新提交 GitHub
2. Vercel 会自动重新部署
3. 约1-2分钟后网站更新

## ❓ 常见问题

**Q：网站无法加载？**
- 检查是否使用了最新版浏览器
- 确认网络可以访问 CDN 资源（tailwindcss、font-awesome、echarts）
- 尝试清除浏览器缓存

**Q：如何更换图片？**
- 建议使用免费图床服务，将图片URL替换到 `image` 字段
- 推荐：sm.ms、imgur、腾讯云COS等

**Q：价格走势图不显示？**
- 确保网络可以访问 `cdn.jsdelivr.net`
- 检查浏览器是否禁用JavaScript

**Q：如何自定义颜色主题？**
- 修改 `index.html` 中 `:root` 的 `--primary` 变量值
- 或修改 `tailwind.config` 中的 `colors.primary`

## 📝 更新日志

### v1.0.0 (2026-05)
- 初始版本发布
- 收录35款2025-2026年主流手机
- 支持多维度筛选、多机对比、价格走势图
- Vercel一键部署

## 📄 许可证

MIT License