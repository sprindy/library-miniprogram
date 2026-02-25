// pages/search/search.js
Page({
  data: {
    query: '',
    books: [],
    loading: false,
    hasSearched: false,
    history: []
  },

  onLoad() {
    const history = wx.getStorageSync('searchHistory') || []
    this.setData({ history })
  },

  onSearchInput(e) {
    this.setData({ query: e.detail.value })
  },

  onSearchConfirm(e) {
    const query = e.detail.value
    if (query.trim()) {
      this.performSearch(query)
    }
  },

  onSearchTap() {
    if (this.data.query.trim()) {
      this.performSearch(this.data.query)
    }
  },

  async performSearch(query) {
    this.setData({ loading: true, hasSearched: true })
    
    // Save to history
    let history = this.data.history
    history = history.filter(h => h !== query)
    history.unshift(query)
    if (history.length > 10) history = history.slice(0, 10)
    this.setData({ history })
    wx.setStorageSync('searchHistory', history)

    // Mock search results
    setTimeout(() => {
      const allBooks = [
        { id: 1, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', cover: 'https://via.placeholder.com/160x220/1890ff/fff?text=Book+1', available: true },
        { id: 2, title: '1984', author: 'George Orwell', cover: 'https://via.placeholder.com/160x220/52c41a/fff?text=Book+2', available: false },
        { id: 3, title: 'Pride and Prejudice', author: 'Jane Austen', cover: 'https://via.placeholder.com/160x220/fa8c16/fff?text=Book+3', available: true },
        { id: 4, title: 'The Catcher in the Rye', author: 'J.D. Salinger', cover: 'https://via.placeholder.com/160x220/722ed1/fff?text=Book+4', available: true }
      ]
      
      const results = allBooks.filter(b => 
        b.title.toLowerCase().includes(query.toLowerCase()) ||
        b.author.toLowerCase().includes(query.toLowerCase())
      )
      
      this.setData({ books: results, loading: false })
    }, 500)
  },

  onHistoryTap(e) {
    const { query } = e.currentTarget.dataset
    this.setData({ query })
    this.performSearch(query)
  },

  onClearHistory() {
    wx.showModal({
      title: 'Clear History',
      content: 'Clear all search history?',
      success: (res) => {
        if (res.confirm) {
          this.setData({ history: [] })
          wx.removeStorageSync('searchHistory')
        }
      }
    })
  },

  onBookTap(e) {
    const { id } = e.currentTarget.dataset
    wx.navigateTo({
      url: `/pages/book-detail/book-detail?id=${id}`
    })
  }
})
