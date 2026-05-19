export default defineAppConfig({
  pages: [
    'pages/home/index',
    'pages/checkin/index',
    'pages/calendar/index',
    'pages/tests/index',
    'pages/guide/index',
    'pages/article-detail/index',
    'pages/profile/index',
    'pages/test-runner/index',
    'pages/result/index',
    'pages/result-detail/index',
    'pages/badge/index',
    'pages/community/index',
  ],
  window: {
    navigationBarTitleText: '如何打好一份工',
    navigationBarBackgroundColor: '#ffffff',
    navigationBarTextStyle: 'black',
    backgroundColor: '#f4f7fb',
    backgroundTextStyle: 'light',
  },
  tabBar: {
    color: '#7a8299',
    selectedColor: '#2746cf',
    backgroundColor: '#ffffff',
    borderStyle: 'black',
    list: [
      {
        pagePath: 'pages/home/index',
        text: '首页',
      },
      {
        pagePath: 'pages/guide/index',
        text: '权益知识',
      },
      {
        pagePath: 'pages/tests/index',
        text: '趣味测试',
      },
      {
        pagePath: 'pages/profile/index',
        text: '我的',
      },
    ],
  },
})
