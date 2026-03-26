const request = require('../utils/request.js')

module.exports = {
  getCategories: () => request({ url: '/service/categories' }),
  getStaffList: (category_id) => {
    const url = category_id ? `/service/list?category_id=${category_id}` : '/service/list'
    return request({ url })
  },
  getStaffDetail: (staff_id) => request({ url: `/service/staff/${staff_id}` })
}
