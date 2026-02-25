// app.js
App({
  globalData: {
    userInfo: null,
    apiBaseUrl: 'https://your-api-domain.com'
  },

  onLaunch() {
    // Load user info from storage
    const userInfo = wx.getStorageSync('userInfo')
    if (userInfo) {
      this.globalData.userInfo = userInfo
    }

    // Check for updates
    this.checkForUpdate()
  },

  checkForUpdate() {
    const updateManager = wx.getUpdateManager()
    updateManager.onCheckForUpdate((res) => {
      if (res.hasUpdate) {
        updateManager.onUpdateReady(() => {
          wx.showModal({
            title: 'Update Available',
            content: 'New version ready. Restart?',
            success: (res) => {
              if (res.confirm) {
                updateManager.applyUpdate()
              }
            }
          })
        })
      }
    })
  },

  setUserInfo(userInfo) {
    this.globalData.userInfo = userInfo
    wx.setStorageSync('userInfo', userInfo)
  }
})
