// pages/book-detail/book-detail.js
const api = require('../../services/api')

Page({
  data: {
    book: null,
    loading: true,
    isBorrowed: false
  },

  onLoad(options) {
    const { id } = options
    this.loadBookDetail(id)
  },

  async loadBookDetail(id) {
    this.setData({ loading: true })
    
    // Mock book data - replace with actual API call
    setTimeout(() => {
      const book = {
        id: parseInt(id),
        title: 'The Great Gatsby',
        author: 'F. Scott Fitzgerald',
        cover: 'https://via.placeholder.com/300x400/1890ff/fff?text=Book+Cover',
        description: 'The Great Gatsby is a 1925 novel by American writer F. Scott Fitzgerald. Set in the Jazz Age on Long Island, the novel depicts narrator Nick Carraway\'s interactions with mysterious millionaire Jay Gatsby and Gatsby\'s obsession to reunite with his former lover, Daisy Buchanan.',
        isbn: '978-0-7432-7356-5',
        publisher: 'Scribner',
        publishDate: '2004-09-30',
        pages: 180,
        category: 'Classic Fiction',
        available: true,
        totalCopies: 5,
        availableCopies: 2
      }
      
      this.setData({ book, loading: false })
    }, 300)
  },

  onBorrowTap() {
    if (!this.data.book.available) {
      wx.showToast({ title: 'Not available', icon: 'none' })
      return
    }
    
    wx.showModal({
      title: 'Borrow Book',
      content: `Borrow "${this.data.book.title}"?`,
      success: (res) => {
        if (res.confirm) {
          this.borrowBook()
        }
      }
    })
  },

  async borrowBook() {
    wx.showLoading({ title: 'Processing...' })
    
    // Mock API call
    setTimeout(() => {
      wx.hideLoading()
      
      this.setData({
        'book.available': false,
        'book.availableCopies': this.data.book.availableCopies - 1,
        isBorrowed: true
      })
      
      wx.showToast({
        title: 'Borrowed successfully',
        icon: 'success'
      })
    }, 1000)
  },

  onShareAppMessage() {
    const { book } = this.data
    return {
      title: book.title,
      path: `/pages/book-detail/book-detail?id=${book.id}`
    }
  }
})
