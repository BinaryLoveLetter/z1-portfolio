# BinaryLoveLetter 个人网站 - 开发进度

## 项目信息
- **技术栈**: Next.js 14.2.30 + Tailwind CSS + Framer Motion + TypeScript + Vitest
- **开始日期**: 2026-05-27
- **最后更新**: 2026-06-21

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
| 联系表单 | `.env.local` | `NEXT_PUBLIC_CONTACT_FORM_ENDPOINT` | ❌ 未配置（演示模式） |
| 站点 URL | `.env.local` | `NEXT_PUBLIC_SITE_URL` | ❌ 未配置（使用默认值） |

---

## 需手动操作事项
> AI 无法执行、需要用户手动操作的事项。

- [ ] 配置 `NEXT_PUBLIC_CONTACT_FORM_ENDPOINT` 环境变量以启用真实联系表单提交
- [ ] 配置 `NEXT_PUBLIC_SITE_URL` 环境变量以覆盖默认域名
- [ ] 将项目推送到 GitHub 以激活 CI/CD 流水线

---

## 已知问题与技术债

| # | 问题 | 严重度 | 状态 |
|---|------|--------|------|
| 1 | 联系表单无后端，演示模式 | 🟡 | 待配置 |
| 2 | Testimonials 条件样式未使用 GlassCard | 🟢 | 保持原样 |
| 3 | 项目详情页较长（240行），可拆分子组件 | 🟢 | 待重构 |
| 4 | i18n 仅完成 3 个示范组件，其余组件待替换 | 🟢 | 待扩展 |
| 5 | 更多组件可做 SC/C 边界拆分（About/Skills/Projects/Timeline/Contact） | 🟢 | 待扩展 |

---

## 变更日志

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

**3. 本地验证**
- `npm run lint` 通过
- `npm run typecheck` 通过
- `npm run test -- --run` 通过，7 个测试文件 / 28 个用例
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

**4. 截图产物**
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
