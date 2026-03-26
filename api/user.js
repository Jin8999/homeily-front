const request = require('../utils/request.js')

module.exports = {
  register: (data) => request({ url: '/user/register', method: 'POST', data }),
  login: (data) => request({ url: '/user/login', method: 'POST', data }),
  getUserInfo: () => request({ url: '/user/profile' })
}
