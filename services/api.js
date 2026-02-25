// services/api.js
const API_BASE = 'https://your-api-domain.com/api'

const request = (url, method = 'GET', data = {}) => {
  return new Promise((resolve, reject) => {
    wx.request({
      url: `${API_BASE}${url}`,
      method,
      data,
      header: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${wx.getStorageSync('token') || ''}`
      },
      success: (res) => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve(res.data)
        } else {
          reject(new Error(res.data.message || 'Request failed'))
        }
      },
      fail: (err) => {
        reject(new Error('Network error'))
      }
    })
  })
}

module.exports = {
  // Books
  getBooks: (params = {}) => request('/books', 'GET', params),
  getBook: (id) => request(`/books/${id}`),
  searchBooks: (query) => request('/books/search', 'GET', { q: query }),
  
  // Borrow/Return
  borrowBook: (id) => request(`/books/${id}/borrow`, 'POST'),
  returnBook: (id) => request(`/books/${id}/return`, 'POST'),
  getBorrowedBooks: () => request('/user/borrowed'),
  
  // User
  login: (code) => request('/auth/login', 'POST', { code }),
  getUserInfo: () => request('/user/profile'),
  updateUserInfo: (data) => request('/user/profile', 'PUT', data)
}
