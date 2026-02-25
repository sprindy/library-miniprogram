// pages/borrowed/borrowed.js
const { formatDate, calculateDueDate } = require('../../utils/helpers')

Page({
  data: {
    borrowedBooks: [],
    loading: false,
    activeTab: 'current' // 'current' or 'history'
  },

  onLoad() {
    this.loadBorrowedBooks()
  },

  onShow() {
    this.loadBorrowedBooks()
  },

  onPullDownRefresh() {
    this.loadBorrowedBooks().then(() => {
      wx.stopPullDownRefresh()
    })
  },

  async loadBorrowedBooks() {
    this.setData({ loading: true })
    
    // Mock data - replace with actual API call
    setTimeout(() => {
      const borrowedBooks = [
        {
          id: 101,
          bookId: 1,
          title: 'The Great Gatsby',
          author: 'F. Scott Fitzgerald',
          cover: 'https://via.placeholder.com/160x220/1890ff/fff?text=Book+1',
          borrowDate: '2024-02-10',
          dueDate: '2024-02-24',
          status: 'active',
          daysLeft: 5
        },
        {
          id: 102,
          bookId: 3,
          title: 'Pride and Prejudice',
          author: 'Jane Austen',
          cover: 'https://via.placeholder.com/160x220/fa8c16/fff?text=Book+3',
          borrowDate: '2024-02-15',
          dueDate: '2024-02-29',
          status: 'active',
          daysLeft: 10
        }
      ]
      
      this.setData({ borrowedBooks, loading: false })
    }, 500)
  },

  onTabChange(e) {
    const { tab } = e.currentTarget.dataset
    this.setData({ activeTab: tab })
  },

  onReturnTap(e) {
    const { id } = e.currentTarget.dataset
    wx.showModal({
      title: 'Return Book',
      content: 'Confirm return this book?',
      success: (res) => {
        if (res.confirm) {
          this.returnBook(id)
        }
      }
    })
  },

  async returnBook(id) {
    wx.showLoading({ title: 'Processing...' })
    
    setTimeout(() => {
      wx.hideLoading()
      
      const borrowedBooks = this.data.borrowedBooks.filter(b => b.id !== id)
      this.setData({ borrowedBooks })
      
      wx.showToast({
        title: 'Returned successfully',
        icon: 'success'
      })
    }, 1000)
  },

  onBookTap(e) {
    const { bookId } = e.currentTarget.dataset
    wx.navigateTo({
      url: `/pages/book-detail/book-detail?id=${bookId}`
    })
  },

  onRenewTap(e) {
    const { id } = e.currentTarget.dataset
    wx.showModal({
      title: 'Renew Book',
      content: 'Extend due date by 14 days?',
      success: (res) => {
        if (res.confirm) {
          wx.showToast({ title: 'Renewed successfully', icon: 'success' })
        }
      }
    })
  }
})
