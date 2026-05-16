# AI & Creative Technologist Portfolio

一个现代、沉浸式的个人作品集网站，使用 Next.js 14、Tailwind CSS 和 Framer Motion 构建。

## 🌟 特性

- **全暗黑主题**：采用 #0a0a0a 主背景、#ffffff 文字和 #22d3ee 科技蓝强调色
- **动态粒子背景**：Canvas 粒子系统，模拟星空效果，可微调强度
- **平滑滚动和微交互**：使用 Framer Motion 实现流畅的动画效果
- **完全响应式**：移动端优先设计，适配各种屏幕尺寸
- **性能优化**：代码分割、图片优化和懒加载
- **无障碍访问**：遵循 Web 内容无障碍指南 (WCAG)

## 🚀 技术栈

- **框架**：Next.js 14 (App Router)
- **样式**：Tailwind CSS
- **动画**：Framer Motion
- **图标**：Lucide React
- **语言**：TypeScript

## 📁 项目结构

```
portfolio-website/
├── app/
│   ├── globals.css          # 全局样式
│   ├── layout.tsx           # 根布局
│   └── page.tsx             # 主页面
├── components/
│   ├── About.tsx            # 关于我区域
│   ├── Contact.tsx          # 联系方式区域
│   ├── Footer.tsx           # 页脚
│   ├── Hero.tsx             # Hero 区域
│   ├── Navbar.tsx           # 导航栏
│   ├── ParticleBackground.tsx  # 粒子背景
│   ├── Projects.tsx         # 项目展示区域
│   └── Skills.tsx           # 技能展示区域
├── public/                  # 静态资源
├── next.config.js           # Next.js 配置
├── tailwind.config.ts       # Tailwind CSS 配置
├── tsconfig.json            # TypeScript 配置
└── package.json             # 项目依赖
```

## 🛠️ 安装和运行

### 前置要求

- Node.js 18.17 或更高版本
- npm、yarn 或 pnpm

### 安装步骤

1. 克隆仓库：
```bash
git clone https://github.com/yourusername/portfolio-website.git
cd portfolio-website
```

2. 安装依赖：
```bash
npm install
# 或
yarn install
# 或
pnpm install
```

3. 运行开发服务器：
```bash
npm run dev
# 或
yarn dev
# 或
pnpm dev
```

如果端口 3000 被占用，可以使用其他端口：
```bash
# 使用端口 3001
npm run dev -- -p 3001
# 或
PORT=3001 npm run dev
```

4. 打开浏览器访问 [http://localhost:3000](http://localhost:3000) 或你指定的端口

### 构建生产版本

```bash
npm run build
npm start
```

## 📝 自定义

### 修改个人信息

在以下组件中修改个人信息：

- `components/Hero.tsx` - 修改标题和副标题
- `components/About.tsx` - 修改自我介绍
- `components/Skills.tsx` - 修改技能列表
- `components/Projects.tsx` - 修改项目信息
- `components/Contact.tsx` - 修改联系方式和社交媒体链接

### 修改主题颜色

在 `tailwind.config.ts` 中修改颜色配置：

```typescript
colors: {
  background: "#0a0a0a",
  foreground: "#ffffff",
  primary: "#22d3ee",
  "primary-dark": "#0ea5e9",
  "primary-light": "#67e8f9",
  // ...
}
```

### 调整粒子效果

在 `components/ParticleBackground.tsx` 中修改粒子数量、速度和连接距离：

```typescript
const particleCount = Math.min(
  100,
  Math.floor((window.innerWidth * window.innerHeight) / 15000)
);

// 修改粒子速度
vx: (Math.random() - 0.5) * 0.5,
vy: (Math.random() - 0.5) * 0.5,

// 修改连接距离
if (distance < 150) {
  // ...
}
```

## 📄 许可证

MIT License

## 🤝 贡献

欢迎提交问题报告和拉取请求！

## 📧 联系方式

如有问题或建议，请通过以下方式联系：

- Email: your.email@example.com
- GitHub: https://github.com/yourusername
- LinkedIn: https://linkedin.com/in/yourusername

---

Built with ❤️ using Vibe Coding
