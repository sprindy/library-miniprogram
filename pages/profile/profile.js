// pages/profile/profile.js
const app = getApp()

Page({
  data: {
    userInfo: null,
    stats: {
      totalBorrowed: 12,
      currentBorrowed: 2,
      overdue: 0
    },
    settings: [
      { icon: '📚', label: 'Borrowing History', path: '' },
      { icon: '⭐', label: 'Favorites', path: '' },
      { icon: '🔔', label: 'Notifications', path: '' },
      { icon: '⚙️', label: 'Settings', path: '' },
      { icon: '❓', label: 'Help & Support', path: '' }
    ]
  },

  onLoad() {
    this.loadUserInfo()
  },

  onShow() {
    this.loadUserInfo()
  },

  loadUserInfo() {
    const userInfo = app.globalData.userInfo || wx.getStorageSync('userInfo')
    if (userInfo) {
      this.setData({ userInfo })
    }
  },

  onGetUserInfo() {
    wx.getUserProfile({
      desc: '用于完善用户资料',
      success: (res) => {
        const userInfo = res.userInfo
        app.setUserInfo(userInfo)
        this.setData({ userInfo })
      }
    })
  },

  onSettingTap(e) {
    const { index } = e.currentTarget.dataset
    const setting = this.data.settings[index]
    
    if (setting.label === 'Settings') {
      wx.showToast({ title: 'Settings coming soon', icon: 'none' })
    } else if (setting.label === 'Help & Support') {
      wx.showToast({ title: 'Contact: support@library.com', icon: 'none' })
    } else {
      wx.showToast({ title: `${setting.label} coming soon`, icon: 'none' })
    }
  },

  onEditProfile() {
    wx.showToast({ title: 'Edit profile coming soon', icon: 'none' })
  }
})
