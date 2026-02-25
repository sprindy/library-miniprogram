// __mocks__/wx.js
// Mock WeChat Mini Program global API

global.wx = {
  request: jest.fn(),
  getStorageSync: jest.fn(),
  setStorageSync: jest.fn(),
  removeStorageSync: jest.fn(),
  showToast: jest.fn(),
  showLoading: jest.fn(),
  hideLoading: jest.fn(),
  showModal: jest.fn(),
  navigateTo: jest.fn(),
  switchTab: jest.fn(),
  stopPullDownRefresh: jest.fn(),
  getUserProfile: jest.fn()
}

module.exports = global.wx
