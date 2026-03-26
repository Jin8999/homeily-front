const vipApi = require('../../api/vip.js')

Page({
  data: {
    plans: [],
    selectedPlan: null,
    currentPrice: 0
  },

  onLoad() {
    this.loadPlans()
  },

  loadPlans() {
    vipApi.getPlans().then(plans => {
      const hotPlan = plans.find(p => p.is_hot === 1) || plans[0]
      this.setData({
        plans: plans,
        selectedPlan: hotPlan?.id,
        currentPrice: hotPlan?.price || 0
      })
    })
  },

  selectPlan(e) {
    const planId = e.currentTarget.dataset.id
    const plan = this.data.plans.find(p => p.id === planId)
    this.setData({
      selectedPlan: planId,
      currentPrice: plan?.price || 0
    })
  },

  pay() {
    wx.showToast({ title: '即将唤起支付...', icon: 'none' })
  }
})
