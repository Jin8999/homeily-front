const serviceApi = require('../../api/service.js')

Page({
  data: {
    cities: ['上海市', '北京市', '深圳市'],
    currentCity: '上海市',
    list: []
  },
  onShow() {
    this.loadStaffList()
  },
  loadStaffList() {
    serviceApi.getStaffList().then(res => {
      this.setData({
        list: res.map(item => ({
          id: item.id,
          image: item.avatar || '',
          title: item.name,
          desc: item.description || '专业服务',
          price: `¥${item.price}/小时`,
          btnText: '预约'
        }))
      })
    }).catch(() => {
      wx.showToast({ title: '加载失败', icon: 'none' })
    })
  },
  onCityChange(e) {
    this.setData({
      currentCity: this.data.cities[e.detail.value]
    })
  },
  toMatch() {
    wx.switchTab({ url: '/pages/match/match' })
  },
  toServices() {
    wx.switchTab({ url: '/pages/services/services' })
  },
  toVip() {
    wx.navigateTo({ url: '/pages/vip/vip' })
  }
})
