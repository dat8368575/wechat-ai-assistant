App({
  onLaunch() {
    if (!wx.cloud) {
      console.error('基础库太低，请把微信和开发者工具基础库升到 3.15.1 以上');
      return;
    }
    wx.cloud.init({
      env: 'YOUR_CLOUDBASE_ENV',
      traceUser: false
    });
  }
});
