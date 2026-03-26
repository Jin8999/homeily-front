const request = require('../utils/request.js')

module.exports = {
  getRecommend: () => request({ url: '/match/recommend' }),
  like: (target_user_id) => request({ url: '/match/like', method: 'POST', data: { target_user_id } }),
  getMatchList: () => request({ url: '/match/list' })
}
