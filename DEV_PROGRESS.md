# BinaryLoveLetter 个人网站 - 开发进度

## 项目信息
- **技术栈**: Next.js 14.2.30 + Tailwind CSS + Framer Motion + TypeScript + Vitest
- **开始日期**: 2026-05-27
- **最后更新**: 2026-06-23

## 里程碑

### M1: 多维度深度优化 ✅
- **日期**: 2026-05-27
- **摘要**: 五轮深度审查，累计修复 64 项问题，覆盖安全、性能、架构、可访问性、数据真实性等维度
- **提交**: de158ae

### M2: 工程化体系搭建 ✅
- **日期**: 2026-05-27
- **摘要**: Next.js 升级、SC/C 边界拆分、CI/CD 流水线、测试体系、i18n 准备
- **提交**: 待提交

---

## API Key 与凭证
> ⚠️ 本节追踪 API Key 的使用位置。绝不写入实际 Key 值。

| 服务 | 配置文件 | 环境变量 | 状态 |
|------|---------|---------|------|
| 联系表单邮件发送 | `.env.local` | `RESEND_API_KEY` | ❌ 未配置（生产环境会返回邮件服务未配置） |
| 联系表单自定义端点 | `.env.local` | `NEXT_PUBLIC_CONTACT_FORM_ENDPOINT` | 可选（默认使用 `/api/contact`） |
| 站点 URL | `.env.local` | `NEXT_PUBLIC_SITE_URL` | ❌ 未配置（使用默认值） |

---

## 需手动操作事项
> AI 无法执行、需要用户手动操作的事项。

- [ ] 配置服务端 `RESEND_API_KEY` 环境变量以启用 `/api/contact` 邮件发送
- [ ] 如需接入外部表单服务，再配置可选的 `NEXT_PUBLIC_CONTACT_FORM_ENDPOINT`
- [ ] 配置 `NEXT_PUBLIC_SITE_URL` 环境变量以覆盖默认域名
- [ ] 将项目推送到 GitHub 以激活 CI/CD 流水线

---

## 已知问题与技术债

| # | 问题 | 严重度 | 状态 |
|---|------|--------|------|
| 1 | 联系表单邮件服务未配置 | 🟡 | 待配置 `RESEND_API_KEY` |
| 2 | Testimonials / Achievements 旧展示链路与数据残留 | 🟢 | 已清理 |
| 3 | 项目详情页较长（240行），可拆分子组件 | 🟢 | 待重构 |
| 4 | 少量系统/API 文案仍未集中到 locale | 🟢 | 待扩展 |
| 5 | 更多组件可做 SC/C 边界拆分（About/Skills/Projects/Timeline/Contact） | 🟢 | 待扩展 |

---

## 变更日志

### 2026-06-23 — 首屏个性化表达

**1. BinaryLoveLetter 品牌语气**
- 首屏描述从通用项目陈列改为“持续更新的产品手账”表达，更贴近个人网站和独立创作者口吻
- Hero 增加一条轻量签名线，明确 BinaryLoveLetter 的个人原则：把复杂系统做得可理解，把个人热情做成可用产品
- 保持原有信息架构、项目数据和 CTA 不变，只做低风险的首屏识别度增强

### 2026-06-23 — 联系表单安全与测试硬化

**1. 联系 API 共享校验**
- 抽出 `lib/contact.ts` 作为联系表单共享纯函数模块，`/api/contact` 路由和测试共用同一份 `validateContactBody`
- 前端联系表单复用共享 `EMAIL_MAX` 常量，避免前后端邮箱长度上限分叉
- `data/contact.test.ts` 不再复制 API 校验逻辑，改为直接覆盖真实共享实现

**2. 日志脱敏**
- 联系 API 和错误边界复用同一套日志脱敏函数
- 脱敏规则补充 `sk-...`、`rk-...`、`pk-...`、`re_...` 等常见密钥形态
- 测试覆盖邮箱、OpenAI 风格 key、Resend 风格 key、GitHub token 和旧 `RESEND_` 前缀的脱敏

**3. 本地验证**
- `npm run test -- --run data/contact.test.ts` 通过，1 个测试文件 / 14 个用例
- `npm run typecheck` 通过
- `npm run lint` 通过

### 2026-06-21 — 托管打磨：导航、首屏与项目索引

**1. 首屏与导航体验**
- 收紧 Hero 首屏上边距、按钮间距和统计区间距，让首屏内容更快进入视野
- 移动端导航补充焦点回填、Escape 关闭、遮罩关闭和滚动锁定验证
- 为主要锚点区块补充 `scroll-mt`，避免固定导航遮挡跳转后的标题
- 回到顶部按钮触发阈值提前到页面中段，保留联系区和表单输入时的隐藏逻辑
- 项目详情页主 CTA 增加稳定最小高度，文档 CTA 补齐图标反馈
- 页脚邮箱入口升级为带图标的联系胶囊，增强页面末端的行动入口
- 页脚导航补齐“经历与教育”入口，复用时间线锚点形成完整站内跳转
- 主导航补齐“经历与教育”入口，桌面导航和移动菜单都可直接跳转到时间线
- 首页 metadata 补齐 canonical、applicationName 和站点级 OG/Twitter 分享图，项目详情页补齐 canonical
- 项目详情页 OpenGraph 补齐 `siteName` 和 `locale`，让分享卡片站点归属与首页一致

**2. 项目与技能区可扫性**
- 项目分类统计卡补充等宽数字、桌面端状态徽标和可访问名称
- 项目列表移动端改为更紧凑的卡片式阅读结构，保留桌面端表格化扫描体验
- 技能年限改为稳定宽度的小型数值徽标，提升移动端两列布局的可读性
- 时间线移动端经历内容补充轻量卡片容器，并为时间线区块补充锚点偏移

**3. 结构清理**
- 删除未挂载 Testimonials / Achievements 展示链路遗留的数据文件和测试文件
- 移除不再使用的 `Testimonial` / `Achievement` 类型，避免项目中心定位之外的旧口径继续留在数据层
- 移除 `SocialLink.color` 旧样式字段，社交入口样式统一由组件自身控制
- 移除联系表单测试文件未使用的 `vi` / `beforeEach` 导入
- npm 包名从 `newhuman-portfolio` 统一为 `binary-love-letter`，避免本地脚本输出继续显示旧项目口径
- 项目详情 loading 的屏幕阅读器文案接入 `zhCN.projectDetail.loading`
- 项目区技术栈溢出和分类统计的 aria 文案接入 `zhCN.projects`
- 联系 API 错误响应、开发日志和邮件正文标签接入 `zhCN.contactApi`
- 首页 metadata keywords 迁入 `siteConfig.keywords`，layout 复用 `siteConfig.name` 生成作者和 JSON-LD 名称
- i18n 技术债记录更新为“少量系统/API 文案待收口”，避免继续记录“仅完成 3 个示范组件”的旧状态

**4. 隐私与后端体验**
- 联系表单开发模式日志改为只记录字段长度，不再输出姓名、邮箱或留言正文片段
- 联系表单邮件发送失败日志改为安全错误摘要，避免完整第三方异常对象进入日志，并对摘要消息做限长、邮箱和疑似密钥脱敏
- 联系表单内存限流在检查前主动清理过期 IP 记录，减少长时间运行后的无用 Map 项
- 联系表单限流 IP 获取补充 `cf-connecting-ip` 和 `x-real-ip` 回退，适配更多代理/CDN 环境
- 联系表单配置文档改为默认 `/api/contact` + 服务端 `RESEND_API_KEY` 口径，避免继续记录“无后端”旧状态
- 首屏顶部留白增加一档，避免固定导航压住开放合作状态标签，移动端标题不再贴顶
- 移动端菜单遮罩和弹层底色加实，菜单打开时隐藏顶栏 toggle，避免出现两个关闭图标
- 移动端菜单打开后的初始焦点改到弹层内部关闭按钮，先提供退出路径，再进入导航链接选择
- 首页和项目详情页 skip link 聚焦层级提升到导航与顶部进度条之上，键盘进入页面时更容易发现“跳到主要内容”
- 页面级容器从 `min-h-screen` 迁移到 `min-h-[100dvh]`，减少移动端浏览器地址栏变化导致的视口高度跳动
- 联系表单提交状态补充 `aria-atomic`，并移除留言字数计数器的逐字 live 播报，降低屏幕阅读器输入噪音
- 导航、页脚、项目详情导航、错误页、404 页、OG 图和联系邮件发件人展示名统一复用 `siteConfig.name`
- 错误页开发日志改为安全错误摘要，避免直接输出完整 `Error` 对象，并复用邮箱和疑似密钥脱敏规则
- 项目详情页“申请内测”按钮改为复用 `project.links.waitlist`，并将数据里的 hash-only 联系入口规范为首页联系表单链接
- 项目列表未上线项目补充“申请内测”入口，复用 `project.links.waitlist`，让列表页和详情页的转化路径一致
- `NEXT_PUBLIC_SITE_URL` 进入 `siteConfig.url` 前会统一裁剪尾部斜杠，避免 sitemap、robots 和 canonical 拼接出双斜杠 URL
- `siteConfig.url` 只接受合法 `http/https` 绝对地址，非法协议、非法字符串、query 和 hash 会被剔除或回退默认域名
- 项目数据测试补充 slug 唯一性和 `links.detail === /apps/{slug}` 约束，降低静态路由和 sitemap 隐性冲突风险
- 错误页和 404 页的装饰图标补充 `aria-hidden`，避免屏幕阅读器重复播报无语义图标
- 联系表单和联系 API 显式限制邮箱地址最长 254 个字符，前端错误文案、输入上限和后端校验保持一致
- 联系表单和联系 API 的邮箱、姓名、留言校验改为基于首尾空格裁剪后的值，避免复制内容时带空格被误判

**5. 本地验证**
- `npm run lint` 通过
- `npm run typecheck` 通过
- `npm run test -- --run` 通过，5 个测试文件 / 23 个用例
- `rg` 验证页面、组件和数据层已无 `testimonials` / `Testimonial`、未挂载 `achievements` / `Achievement` 引用残留
- `rg` 验证 `SocialLink.color` 已无引用残留
- `rg` 验证联系表单测试文件已无未使用的 `vi` / `beforeEach` 导入
- `rg` 验证业务代码和包元数据已无 `newhuman-portfolio`、`BinaryLoveLetter's Blog` 和错误品牌拼写残留
- `rg` 验证项目详情 loading 已无硬编码“项目详情加载中”
- `rg` 验证项目区技术栈溢出和分类统计 aria 文案已改为 locale 组合
- `rg` 验证联系 API 路由已无硬编码中文响应和邮件正文文案
- `rg` 验证 `app/layout.tsx` 已无硬编码中文 keywords 和 `BinaryLoveLetter` 作者名
- `rg` 验证 `DEV_PROGRESS.md` 已无过时 i18n 示例组件状态
- `rg` 验证联系接口开发日志已无“消息内容”和留言正文截断输出
- `rg` 验证联系接口邮件发送失败日志不再直接输出完整 `error` 对象，并存在 `[redacted-email]` / `[redacted-secret]` 脱敏规则
- `rg` 验证联系接口限流检查会调用 `pruneExpiredRateLimitEntries`
- `rg` 验证联系接口 IP 识别包含 `x-forwarded-for`、`cf-connecting-ip` 和 `x-real-ip`
- `rg` 验证 `DEV_PROGRESS.md` 已无联系表单旧后端状态和旧公开端点启用口径
- Playwright 验证 390px 移动端菜单展开稳定态、内部关闭、点击项目中心后关闭菜单并滚动到 `#projects`
- Playwright 验证 390px 移动端菜单打开后焦点落在内部关闭按钮，Escape 可关闭并回到菜单 toggle
- Playwright 验证首页和项目详情页首个 Tab 会显示 skip link，层级高于导航，Enter 后焦点进入 `main#main-content`
- Playwright 验证 390px 移动端首屏和 1440px 桌面首屏无导航压住状态标签、无控制台错误
- Playwright 验证 390px 首页和项目详情页主容器 `min-height` 计算为视口高度、无横向溢出且无控制台错误
- `rg` 验证 `app` / `components` 已无 `min-h-screen` 残留
- Playwright 验证联系表单空提交会聚焦姓名字段并设置 `aria-invalid` / `aria-describedby`，补齐姓名后再次提交会聚焦邮箱字段
- Playwright 验证留言字数计数器无 `aria-live`，提交状态节点存在 `role="status"` / `aria-live="polite"` / `aria-atomic="true"`
- `rg` 验证 `app` / `components` 已无直接硬编码 `BinaryLoveLetter` 展示名
- Playwright 验证首页导航、页脚、项目详情导航仍显示 BinaryLoveLetter，OG 图接口返回 `image/png`，且 390px 下无横向溢出和控制台错误
- `rg` 验证错误页已无 `console.error(error)` 直接输出，并存在 `[redacted-email]` / `[redacted-secret]` 脱敏规则
- Playwright 验证开发中项目详情页“申请内测” href 为 `/#contact-form`，点击后回到首页联系表单，无横向溢出和控制台错误
- `vitest` 覆盖未上线项目必须存在 `links.waitlist`，且 waitlist 为 hash-only 联系入口
- Playwright 验证项目列表“开发中项目”筛选下有 4 个“申请内测”入口，点击后跳转到 `#contact-form`，移动端按钮无挤压、无横向溢出和控制台错误
- `vitest` 覆盖 `normalizeSiteUrl` 对尾部斜杠、空值和带空格 URL 的处理
- `vitest` 覆盖 `normalizeSiteUrl` 对非法 URL、非 http/https 协议、query 和 hash 的处理
- `vitest` 覆盖项目 slug 不重复，且每个项目详情链接与 slug 精确一致
- 本地生产服务请求 `robots.txt` / `sitemap.xml` 均返回 200，并显式验证输出中无 `https://...//` 双斜杠 URL
- `rg` 验证直接渲染的 lucide 装饰图标均有 `aria-hidden`，`iconMap` 图标通过统一 props 隐藏
- `vitest` 覆盖联系 API 拒绝超过 254 字符的邮箱地址，`rg` 验证前端 `maxLength`、前端错误文案和后端校验共用 254 上限
- Playwright 验证生产页面联系表单邮箱输入 `maxlength=254`、`type=email`、`aria-required=true`，且 390px 下无横向溢出和控制台错误
- `vitest` 覆盖带首尾空格的邮箱、姓名和留言会被接受并裁剪，`rg` 验证前端和后端均使用裁剪后的字段做长度和格式校验
- Playwright 验证移动端导航、锚点偏移、项目区块和技能区块在 390px / 1440px 下无横向溢出
- Playwright 验证回到顶部按钮初始隐藏、中段显示、输入框聚焦隐藏、点击后回顶并隐藏
- Playwright 验证项目详情页在 390px / 1440px 下无横向溢出，主 CTA 可见且高度达标
- Playwright 验证页脚联系方式在 390px / 1440px 下无横向溢出，邮箱入口可见且高度达标
- Playwright 验证时间线在 390px / 1440px 下无横向溢出，4 条经历正常渲染，锚点偏移生效
- Playwright 验证页脚“经历与教育”链接在 390px / 1440px 下存在并可跳转到 `#timeline`
- Playwright 验证主导航“经历与教育”在 1440px 下无溢出，移动菜单含 5 个入口并可跳转到 `#timeline`
- Playwright 验证主导航在 1024px / 1100px / 1280px 窄桌面断点下无横向溢出，联系入口保持可见
- `npm run build` 通过，生产构建生成 18 个静态页面，首页 First Load JS 为 162 kB，项目详情页为 142 kB
- Playwright 验证首页 canonical、OG/Twitter 分享图和 application-name 存在，项目详情页 canonical 指向对应项目地址
- Playwright 验证项目详情页 `og:site_name` 为 BinaryLoveLetter，`og:locale` 为 zh_CN，项目分享图存在

**6. 截图产物**
- `C:/pg-temp/z1-project-summary-mobile.png`
- `C:/pg-temp/z1-project-summary-desktop.png`
- `C:/pg-temp/z1-skills-badges-mobile.png`
- `C:/pg-temp/z1-skills-badges-desktop.png`
- `C:/pg-temp/z1-back-to-top-visible-mobile.png`
- `C:/pg-temp/z1-detail-cta-mobile.png`
- `C:/pg-temp/z1-detail-cta-desktop.png`
- `C:/pg-temp/z1-footer-contact-mobile.png`
- `C:/pg-temp/z1-footer-contact-desktop.png`
- `C:/pg-temp/z1-timeline-cards-mobile.png`
- `C:/pg-temp/z1-timeline-cards-desktop.png`
- `C:/pg-temp/z1-footer-timeline-nav-mobile.png`
- `C:/pg-temp/z1-footer-timeline-nav-desktop.png`
- `C:/pg-temp/z1-main-nav-timeline-mobile.png`
- `C:/pg-temp/z1-main-nav-timeline-desktop.png`
- `C:/pg-temp/z1-nav-breakpoint-1024.png`
- `C:/pg-temp/z1-nav-breakpoint-1100.png`
- `C:/pg-temp/z1-nav-breakpoint-1280.png`
- `C:/pg-temp/z1-mobile-menu-focus.png`
- `C:/pg-temp/z1-skip-link-home.png`
- `C:/pg-temp/z1-skip-link-detail.png`

### 2026-05-27 — M2: 工程化体系搭建

**1. Next.js 升级 14.0.4 → 14.2.30 LTS**
- 修复 CVE-2024-56332、CVE-2025-32421 等安全漏洞
- eslint-config-next 同步升级到 14.2.30
- 构建通过，零 breaking change

**2. SC/C 边界拆分（3 个组件）**
- Achievements → index.tsx (Server) + AchievementsClient.tsx (Client)
- Testimonials → index.tsx (Server) + TestimonialsClient.tsx (Client)
- CallToAction → index.tsx (Server) + CallToActionClient.tsx (Client)
- Server Component 零 JS，Client Wrapper 仅含动画逻辑

**3. CI/CD 流水线**
- 创建 .github/workflows/ci.yml
- 触发条件：push/PR 到 main 分支
- 流水线：安装依赖 → Lint → TypeCheck → Build
- 支持 Node.js 18/20 双版本矩阵

**4. 测试体系**
- 安装 Vitest + @testing-library/react + @testing-library/jest-dom
- 配置 vitest.config.ts + vitest.setup.ts
- 6 个测试文件，21 个测试用例，全部通过
- 覆盖：site.ts、projects.ts、skills.ts、testimonials.ts、achievements.ts、experiences.ts

**5. i18n 准备**
- 创建 locales/zh-CN.ts，集中管理所有中文文本
- 创建 hooks/useLocale.ts，未来切换语言只需修改此 Hook
- 3 个示范组件已替换：Navbar、Footer、Contact
- 其余组件的中文文本已在 zh-CN.ts 中预留

### 2026-05-27 — M1: 五轮深度优化（64 项）

**第一轮：安全与基础修复（16 项）**
- 域名统一为 siteConfig.url，支持环境变量
- 邮箱/GitHub 从 siteConfig 统一获取
- 替换虚构 testimonials 为项目用户真实反馈
- 联系表单支持真实提交端点
- CountUp RAF 卸载时取消
- LoadingScreen setTimeout 清除 + mounted flag
- Skills 索引扁平化计算 + setTimeout cleanup
- ScrollProgress 除零保护 + 上限 clamp
- iconMap 添加 fallback 图标
- 主题色统一为 CSS 变量 + Tailwind boxShadow token
- Canvas DPR 适配 + resize 重新分布粒子
- allProjects 包裹 useMemo
- 4 个 IntersectionObserver 合并为 1 个
- 统计数据统一到 site.ts
- 筛选按钮添加 aria-pressed，星级添加 aria-label
- Timeline 移动端响应式 + role="list/listitem"

**第二轮：数据与架构修复（16 项）**
- achievements/experiences 模板占位数据替换为真实内容
- 外部链接从 Link 改为 a + target="_blank"
- 统计数据与实际项目数对齐（45+ → 11+）
- 剩余硬编码颜色值统一为常量引用
- Contact 演示模式改为明确提示
- LoadingScreen 防止双重触发 handleLoad
- .gitignore 补充 .claude/ .trae/ .env
- next.config.js 补充安全响应头
- 图标映射抽取为共享模块 iconMap.tsx
- useInView 封装为自定义 Hook useSectionInView
- ProjectCard 添加 React.memo
- ParticleBackground/MouseGlow 添加 ssr:false
- 魔法数字提取为命名常量
- types.ts 改用 import type
- Tailwind 配置清理死代码

**第三轮：设计模式修复（12 项）**
- iconMap 数字索引键改为语义化键名 + site.ts iconKey 字段
- LoadingScreen animate 使用命名常量
- layout.tsx theme-color 使用 THEME_COLOR 常量
- ParticleBackground ctx.setTransform 替代 ctx.scale
- ScrollProgress z-index 提升到 z-[60]
- Hero scrollTo 简化为可选链调用
- Contact 表单 setTimeout cleanup
- next.config.js 移除/恢复 unsplash 域名
- Navbar 移动菜单 aria-controls 关联
- error.tsx 仅开发环境 console.error
- About.tsx 文案数据从 site.ts 获取

**第四轮：React 反模式修复（15 项）**
- 恢复 Unsplash 图片域名白名单（修复全站图片 400）
- About 硬编码索引改为语义化查找
- 精简 dynamic import（9 个轻量组件改为静态 import）
- Skills level 范围校验 clamp
- SectionHeader 重复 Observer 消除（7 个组件传入 inView）
- CountUp end prop 变化时重置动画
- CSS 一致性统一（bg-white/5→bg-card, hover:border-primary/50）
- filteredProjects 添加 useMemo
- testimonials avatar 改为 optional
- 抽取 SmartLink 组件消除重复链接逻辑
- SectionHeader 删除死代码 id prop
- TypewriterText 类型安全（ReturnType<typeof setTimeout>）
- iconMap socialIconsSm 补全 mail 图标

**第五轮：架构级优化（5 项）**
- 抽取 GlassCard 组件统一卡片样式（6 个组件 10 处替换）
- types.ts 数据接口纯净化（Stat→StatData, Expertise→ExpertiseData, 移除 React.ReactNode）
- opengraph-image.tsx 颜色常量化
- LoadingScreen progressbar 语义修正（role 从遮罩层移到进度条元素）
- Footer 确认为 Server Component
