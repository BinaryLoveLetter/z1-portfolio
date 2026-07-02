# BinaryLoveLetter

AI 与创意技术融合的个人项目中心网站，集中展示 AI Agent、Web 平台、桌面工具、写作工具和知识库项目。

## 功能特性

- **深色作品集视觉**：使用克制的暗色背景、青绿色强调色和项目型信息层级
- **项目中心与详情页**：展示项目状态、技术栈、目标用户、核心价值和线上入口
- **响应式导航**：桌面端高效扫描，移动端支持实际展开、关闭和焦点管理
- **联系入口**：内置联系表单、邮箱和 GitHub 入口，支持演示模式兜底
- **无障碍与性能**：包含跳转主内容、ARIA 标注、焦点态、代码分割和构建验证

## 技术栈

- **框架**：Next.js 15 (App Router)
- **样式**：Tailwind CSS 3.4
- **动画**：Framer Motion
- **图标**：Lucide React
- **语言**：TypeScript

## 安装和运行

前置要求：Node.js 20.19 或更高版本

```bash
git clone https://github.com/BinaryLoveLetter/Z1.git
cd Z1
npm install
npm run dev
```

打开浏览器访问 [http://localhost:3000](http://localhost:3000)

### 环境变量

复制 `.env.example` 为 `.env.local` 后按需配置：

- `RESEND_API_KEY`、`RESEND_FROM_EMAIL`：启用联系表单邮件发送。
- `CONTACT_ALLOWED_ORIGINS`、`CONTACT_REQUIRE_FORM_HEADER`：限制联系表单请求来源和表单标识。
- `CONTACT_RATE_LIMIT_MAX`、`CONTACT_RATE_LIMIT_WINDOW_MS`：控制同一 IP 的提交频率。
- `CONTACT_EMAIL_RATE_LIMIT_MAX`、`CONTACT_EMAIL_RATE_LIMIT_WINDOW_MS`：控制同一邮箱的提交频率。
- `CONTACT_RATE_LIMIT_KEY_SALT`：限流 key 摘要盐值，生产环境建议配置。
- `UPSTASH_REDIS_REST_URL`、`UPSTASH_REDIS_REST_TOKEN`：启用持久限流，避免多实例或 serverless 冷启动绕过内存限流。
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY`、`TURNSTILE_SECRET_KEY`：启用 Cloudflare Turnstile 人机验证，两个值需要同时配置。

### 健康检查

- `/api/live` 是 liveness，只证明 Next.js 进程可以响应，不检查邮件、Redis 或 Turnstile。
- `/api/health` 是 readiness，用于部署探针和基础配置检查。返回 `200` 表示关键配置可用；返回 `503` 表示邮件服务、持久限流或 Turnstile 存在缺失/不完整配置。响应不会包含密钥值。

### 安全头与 CSP

站点通过 `middleware.ts` 为请求注入 CSP nonce，并统一设置 CSP、HSTS、`X-Frame-Options`、`X-Content-Type-Options`、`Referrer-Policy` 和 `Permissions-Policy`。生产环境的 `script-src` 不再允许 `'unsafe-inline'`；开发环境为了 Next.js HMR 保留必要的 `'unsafe-inline'` 和 `'unsafe-eval'`。

如果后续新增内联脚本，需要通过 `next/headers` 读取 `x-nonce` 并传给脚本的 `nonce` 属性，避免放宽生产 CSP。

### 质量检查

```bash
npm run lint
npm run typecheck
npm test
npm run test:e2e
```

Showcase E2E 已按成本分层：

```bash
npm run test:e2e:showcase:smoke
npm run test:e2e:showcase:visual
npm run test:e2e:showcase:workbench
npm run test:e2e:showcase:budget
```

CI 中 PR 只跑关键 smoke，push 到主分支跑完整 E2E。本地直接运行 `npm run test:e2e` 时仍使用 `next dev`，并覆盖移动端联系表单提交。

上线前可用 `npm run preflight` 串联生产环境变量核对、lint、typecheck、unit test、audit、build 和关键 E2E。正式上线不要跳过环境变量核对；本地临时验证可加 `-- --skip-env`。

部署前后的检查和回滚步骤见 [部署与回滚运行手册](docs/deployment-runbook.md)。

### 动效背景资产

Showcase 动效背景使用 `image-set` 优先加载 AVIF/WebP，并保留压缩后的 PNG 兜底。修改 `public/showcase-*.png` 后运行：

```bash
npm run optimize:showcase-assets
```

### 构建生产版本

```bash
npm run build
npm start
```

## 联系方式

- Email: zhaoqunliu5@gmail.com
- GitHub: https://github.com/BinaryLoveLetter
- 网站: https://lzq0325.icu
