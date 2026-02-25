// pages/index/index.js
const api = require('../../services/api')

Page({
  data: {
    books: [],
    loading: false,
    banners: [
      { id: 1, image: 'https://via.placeholder.com/750x300/1890ff/fff?text=Library', title: 'Welcome to Library' },
      { id: 2, image: 'https://via.placeholder.com/750x300/52c41a/fff?text=New+Books', title: 'New Arrivals' }
    ]
  },

  onLoad() {
    this.loadBooks()
  },

  onPullDownRefresh() {
    this.loadBooks().then(() => {
      wx.stopPullDownRefresh()
    })
  },

  async loadBooks() {
    this.setData({ loading: true })
    try {
      // Mock data for now - replace with actual API call
      const mockBooks = [
        { id: 1, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', cover: 'https://via.placeholder.com/160x220/1890ff/fff?text=Book+1', available: true },
        { id: 2, title: '1984', author: 'George Orwell', cover: 'https://via.placeholder.com/160x220/52c41a/fff?text=Book+2', available: false },
        { id: 3, title: 'Pride and Prejudice', author: 'Jane Austen', cover: 'https://via.placeholder.com/160x220/fa8c16/fff?text=Book+3', available: true },
        { id: 4, title: 'The Catcher in the Rye', author: 'J.D. Salinger', cover: 'https://via.placeholder.com/160x220/722ed1/fff?text=Book+4', available: true }
      ]
      this.setData({ books: mockBooks, loading: false })
    } catch (err) {
      this.setData({ loading: false })
      wx.showToast({ title: 'Load failed', icon: 'none' })
    }
  },

  onBookTap(e) {
    const { id } = e.currentTarget.dataset
    wx.navigateTo({
      url: `/pages/book-detail/book-detail?id=${id}`
    })
  },

  onSearchTap() {
    wx.switchTab({ url: '/pages/search/search' })
  },

  onBannerTap(e) {
    const { index } = e.currentTarget.dataset
    console.log('Banner tapped:', index)
  }
})
