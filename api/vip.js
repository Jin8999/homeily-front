const request = require('../utils/request.js')

module.exports = {
  getPlans: () => request({ url: '/vip/plans' })
}
