// __tests__/services/api.test.js
// Setup mock before importing API
require('../../__mocks__/wx')
const api = require('../../services/api')

describe('API Service', () => {
  beforeEach(() => {
    wx.request.mockClear()
    wx.getStorageSync.mockClear()
  })

  describe('getBooks', () => {
    test('calls correct endpoint with GET method', async () => {
      wx.getStorageSync.mockReturnValue('test-token')
      wx.request.mockImplementation(({ success }) => {
        success({ statusCode: 200, data: [{ id: 1, title: 'Test Book' }] })
      })

      const books = await api.getBooks()

      expect(wx.request).toHaveBeenCalledWith(
        expect.objectContaining({
          url: expect.stringContaining('/books'),
          method: 'GET'
        })
      )
      expect(books).toEqual([{ id: 1, title: 'Test Book' }])
    })

    test('passes query parameters', async () => {
      wx.getStorageSync.mockReturnValue('test-token')
      wx.request.mockImplementation(({ success }) => {
        success({ statusCode: 200, data: [] })
      })

      await api.getBooks({ limit: 10, page: 2 })

      expect(wx.request).toHaveBeenCalledWith(
        expect.objectContaining({
          data: { limit: 10, page: 2 }
        })
      )
    })
  })

  describe('getBook', () => {
    test('fetches single book by id', async () => {
      wx.getStorageSync.mockReturnValue('test-token')
      wx.request.mockImplementation(({ success }) => {
        success({ statusCode: 200, data: { id: 123, title: 'Single Book' } })
      })

      const book = await api.getBook(123)

      expect(wx.request).toHaveBeenCalledWith(
        expect.objectContaining({
          url: expect.stringContaining('/books/123')
        })
      )
      expect(book.title).toBe('Single Book')
    })
  })

  describe('borrowBook', () => {
    test('sends POST request to borrow endpoint', async () => {
      wx.getStorageSync.mockReturnValue('test-token')
      wx.request.mockImplementation(({ success }) => {
        success({ statusCode: 200, data: { success: true } })
      })

      const result = await api.borrowBook(456)

      expect(wx.request).toHaveBeenCalledWith(
        expect.objectContaining({
          url: expect.stringContaining('/books/456/borrow'),
          method: 'POST'
        })
      )
    })
  })

  describe('searchBooks', () => {
    test('sends search query', async () => {
      wx.getStorageSync.mockReturnValue('test-token')
      wx.request.mockImplementation(({ success }) => {
        success({ statusCode: 200, data: [{ id: 1, title: 'Search Result' }] })
      })

      await api.searchBooks('javascript')

      expect(wx.request).toHaveBeenCalledWith(
        expect.objectContaining({
          url: expect.stringContaining('/books/search'),
          data: { q: 'javascript' }
        })
      )
    })
  })

  describe('error handling', () => {
    test('rejects on non-2xx status', async () => {
      wx.getStorageSync.mockReturnValue('test-token')
      wx.request.mockImplementation(({ success }) => {
        success({ statusCode: 404, data: { message: 'Not found' } })
      })

      await expect(api.getBook(999)).rejects.toThrow('Not found')
    })

    test('rejects on network failure', async () => {
      wx.getStorageSync.mockReturnValue('test-token')
      wx.request.mockImplementation(({ fail }) => {
        fail(new Error('Network error'))
      })

      await expect(api.getBooks()).rejects.toThrow('Network error')
    })
  })
})
