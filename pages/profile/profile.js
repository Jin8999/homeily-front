const userApi = require('../../api/user.js')
const config = require('../../utils/config.js')

Page({
  data: {
    userInfo: {},
    stats: { matched: 0, trips: 0, points: 0 }
  },
  onShow() {
    this.loadUserInfo()
  },
  loadUserInfo() {
    userApi.getUserInfo().then(res => {
      this.setData({
        userInfo: {
          name: res.nickname || '未设置昵称',
          level: res.vip_level || 0,
          avatar: res.avatar || '',
          slogan: res.bio || '暂无签名'
        }
      })
    }).catch(() => {
      wx.showToast({ title: '获取用户信息失败', icon: 'none' })
    })
  },
  toWallet() { wx.showToast({ title: '钱包功能开发中', icon: 'none' }) },
  toOrders() { wx.showToast({ title: '订单功能开发中', icon: 'none' }) },
  logout() {
    wx.showModal({
      title: '提示',
      content: '确定退出登录？',
      success: (res) => {
        if (res.confirm) {
          wx.removeStorageSync(config.storageKeys.token)
          wx.showToast({ title: '已退出', icon: 'success' })
          setTimeout(() => wx.reLaunch({ url: '/pages/login/login' }), 1500)
        }
      }
    })
  }
})
