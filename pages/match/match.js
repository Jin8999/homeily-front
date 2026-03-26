const matchApi = require('../../api/match.js')

Page({
  data: {
    currentUser: {},
    isOffline: false
  },
  onShow() {
    this.loadRecommend()
  },
  loadRecommend() {
    matchApi.getRecommend().then(res => {
      if (res && res.length > 0) {
        const user = res[0]
        this.setData({
          currentUser: {
            id: user.id,
            name: user.nickname || '未知',
            age: user.age || 0,
            avatar: user.avatar || '',
            distance: '未知',
            status: '在线'
          }
        })
      }
    }).catch(() => {
      wx.showToast({ title: '暂无推荐', icon: 'none' })
    })
  },
  skip() {
    this.loadRecommend()
  },
  like() {
    const userId = this.data.currentUser.id
    if (!userId) {
      wx.showToast({ title: '暂无用户', icon: 'none' })
      return
    }
    matchApi.like(userId).then(() => {
      wx.showToast({ title: '已喜欢', icon: 'success' })
      this.loadRecommend()
    })
  },
  toggleOffline() {
    this.setData({ isOffline: !this.data.isOffline })
  }
})
