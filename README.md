# Homeily 微信小程序前端

## 项目结构

```
front/
├── pages/
│   ├── index/         # 首页
│   ├── match/         # 交友匹配
│   ├── services/      # 服务广场
│   ├── profile/       # 个人中心
│   └── vip/           # 会员特权
├── utils/
│   └── request.js     # HTTP 请求封装
├── pages.json         # 页面配置
└── app.json           # 应用配置
```

## 功能模块

### 1. 首页 (index)
- 城市切换
- 搜索功能
- 轮播广告
- 金刚区快捷入口
- 热门推荐列表

### 2. 交友匹配 (match)
- 卡片滑动交互
- 实名认证标识
- 聊天限制提示
- 下线保护功能

### 3. 服务广场 (services)
- 旅游搭子/家政服务切换
- 筛选功能
- 列表展示

### 4. 个人中心 (profile)
- 用户信息展示
- 数据统计
- 实名认证状态
- 钱包与订单入口
- 合规准则说明

### 5. 会员特权 (vip)
- 会员身份展示
- 权益说明
- 订阅方案选择
- 支付功能

## 技术栈

- uni-app 框架
- 微信小程序
- Vant Weapp UI 组件库（需安装）

## 安装依赖

```bash
npm install @vant/weapp
```

## 运行

```bash
# 微信开发者工具导入项目
# 选择 front 目录
```

## API 接口

所有接口请求通过 `utils/request.js` 统一封装，基础 URL：`https://api.homeily.com`

## 注意事项

- tabBar 图标需放置在 `static/tabbar/` 目录
- 所有图片资源需替换为实际资源
- 需配置微信小程序 AppID
