const userApi = require('../../api/user.js')
const config = require('../../utils/config.js')

Page({
  data: {
    phone: '',
    password: ''
  },

  onPhoneInput(e) {
    this.setData({ phone: e.detail.value })
  },

  onPasswordInput(e) {
    this.setData({ password: e.detail.value })
  },

  handleLogin() {
    const { phone, password } = this.data
    if (!phone || !password) {
      wx.showToast({ title: '请输入手机号和密码', icon: 'none' })
      return
    }
    userApi.login({ phone, password }).then(res => {
      wx.setStorageSync(config.storageKeys.token, res.token)
      wx.showToast({ title: '登录成功', icon: 'success' })
      setTimeout(() => wx.switchTab({ url: '/pages/index/index' }), 1500)
    })
  },

  handleRegister() {
    const { phone, password } = this.data
    if (!phone || !password) {
      wx.showToast({ title: '请输入手机号和密码', icon: 'none' })
      return
    }
    userApi.register({ phone, password, nickname: '新用户' }).then(res => {
      wx.setStorageSync(config.storageKeys.token, res.token)
      wx.showToast({ title: '注册成功', icon: 'success' })
      setTimeout(() => wx.switchTab({ url: '/pages/index/index' }), 1500)
    })
  }
})
