const serviceApi = require('../../api/service.js')

Page({
  data: {
    activeTab: 'travel',
    staffList: []
  },
  onShow() {
    if (this.data.activeTab === 'house') {
      this.loadStaffList()
    }
  },
  switchTab(e) {
    const tab = e.currentTarget.dataset.tab
    this.setData({ activeTab: tab })
    if (tab === 'house') {
      this.loadStaffList()
    }
  },
  loadStaffList() {
    serviceApi.getStaffList().then(res => {
      this.setData({ staffList: res })
    }).catch(() => {
      wx.showToast({ title: '加载失败', icon: 'none' })
    })
  },
  publishDemand() {
    wx.showToast({ title: '发布需求功能开发中', icon: 'none' })
  }
})
