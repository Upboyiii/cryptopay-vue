# CryptoPag Landing Page - Vue.js

🇧🇷 Vue.js版本的CryptoPag巴西足球落地页

## 📋 项目特性

- ✅ **Vue 2框架**: 使用Vue.js构建
- ✅ **双语支持**: 葡萄牙语（巴西）和英语
- ✅ **响应式设计**: 适配所有设备
- ✅ **组件化架构**: 模块化组件设计
- ✅ **国际化**: 使用vue-i18n
- ✅ **动画效果**: 流畅的滚动动画

## 🚀 快速开始

### 安装依赖

```bash
cd cryptopag-vue-landing
npm install
```

### 开发模式

```bash
npm run serve
```

访问 http://localhost:8080

### 构建生产版本

```bash
npm run build
```

## 📁 项目结构

```
cryptopag-vue-landing/
├── public/              # 静态资源
│   └── index.html
├── src/
│   ├── assets/          # 图片、字体等
│   │   └── logo.svg
│   ├── components/      # Vue组件
│   │   ├── Navbar.vue
│   │   ├── Hero.vue
│   │   ├── Features.vue
│   │   ├── HowItWorks.vue
│   │   ├── Stats.vue
│   │   ├── Testimonials.vue
│   │   ├── CTA.vue
│   │   └── Footer.vue
│   ├── i18n/           # 国际化配置
│   │   ├── index.js
│   │   └── locale/
│   │       ├── pt-BR.json
│   │       └── en-US.json
│   ├── pages/          # 页面组件
│   │   └── Home.vue
│   ├── App.vue         # 根组件
│   ├── main.js         # 入口文件
│   └── router.js       # 路由配置
├── package.json
├── vue.config.js
└── README.md
```

## 🎨 组件说明

- **Navbar**: 导航栏，包含语言切换和CTA按钮
- **Hero**: 首屏区域，展示主标题和统计数据
- **Features**: 功能特点展示
- **HowItWorks**: 使用流程说明
- **Stats**: 统计数据展示（带动画）
- **Testimonials**: 用户评价
- **CTA**: 转化区域，包含邮箱收集表单
- **Footer**: 页脚，包含社交媒体链接

## 🌐 语言切换

默认语言为葡萄牙语（pt-BR），用户可以通过导航栏切换语言。语言选择会保存在localStorage中。

## 📝 自定义内容

### 修改文案

编辑 `src/i18n/locale/pt-BR.json` 和 `src/i18n/locale/en-US.json`

### 修改Logo

替换 `src/assets/logo.svg` 文件

### 修改颜色

在各个组件的 `<style>` 部分修改CSS变量

## 🔧 技术栈

- Vue 2.6.14
- Vue Router 3.6.5
- Vue I18n 8.21.0
- Vue CLI 5.0

## 📄 License

© 2026 CryptoPag. All rights reserved.

