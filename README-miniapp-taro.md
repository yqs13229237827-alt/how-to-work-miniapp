# miniapp-taro

这是在现有 Vite React 项目旁新增的 Taro React 微信小程序子工程，目录为 `miniapp-taro/`。

## 启动方式

1. 在仓库根目录启动后端接口：`npm run server:dev`
2. 在 `miniapp-taro/` 中安装依赖：`npm install`
3. 运行微信小程序开发模式：`npm run dev:weapp`
4. 用微信开发者工具打开 `miniapp-taro/`，项目根目录使用自带 `project.config.json`，编译目录为 `dist/`

## 接口说明

- 默认请求地址：`http://127.0.0.1:3001/api`
- 可通过环境变量 `TARO_APP_API_BASE_URL` 覆盖
- 已接入真实接口页面：首页、测试列表、个人中心
- 当前对齐的真实接口包括 `/api/home`、`/api/tests`、`/api/profile/me`
