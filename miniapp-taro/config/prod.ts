export default {
  env: {
    NODE_ENV: '"production"',
    TARO_APP_API_BASE_URL: JSON.stringify(
      process.env.TARO_APP_API_BASE_URL || 'https://api.novaluxaistudio.cn/api',
    ),
  },
  defineConstants: {},
}
