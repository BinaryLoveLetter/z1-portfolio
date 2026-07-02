# 个人网站创作档案扩展执行方案

状态：V1 已完成，本地媒体结构已预留  
适用仓库：`Z1`  
目标版本：V1 静态内容版  
执行原则：最小改动、复用现有结构、每阶段可验证、先静态后托管扩展

## 1. 背景与目标

当前网站已经是一个稳定的个人项目中心，核心内容由 `data/projects.ts` 和 `/apps/[slug]` 项目详情页驱动。后续如果要放自己的图片作品、一本书、一个视频、个人简历，需要从“项目作品集”扩展为“个人创作中枢”。

本次规划的目标不是一次性做后台管理系统，而是先完成一个可上线、可维护、可继续扩展的静态内容架构。

V1 要达到：

- 首页可以展示“项目中心”和“创作档案”两条内容线。
- 图片、书、视频、简历有统一入口，但详情页按内容类型差异化展示。
- 简历有独立页面，支持网页阅读和 PDF 下载入口。
- 新内容可以通过改 `data/` 文件添加，不需要改组件逻辑。
- 构建、类型检查、测试、基础 SEO 都保持通过。

## 2. 当前约束

- 技术栈是 Next.js 14 App Router、TypeScript、Tailwind CSS、Framer Motion。
- 现有视觉风格是深色、克制、技术感和项目中心式信息层级。
- 当前项目详情模板围绕 `Project` 写死，不适合直接承载图片、书、视频、简历。
- `next.config.js` 目前只允许 `images.unsplash.com` 远程图片；本地 `public/` 图片不受这个限制。
- 仓库目前没有 `docs/` 目录，本文件作为后续执行依据。

## 3. 总体设计

新增“创作档案”内容模型，与项目模型并列，不把图片、书、视频、简历强行塞进 `Project`。

建议的信息架构：

```txt
首页
├─ 关于我
├─ 技能
├─ 项目中心
├─ 创作档案
│  ├─ 图片作品
│  ├─ 书与长文
│  ├─ 视频
│  └─ 简历
├─ 经历与教育
└─ 联系

详情页
├─ /apps/[slug]              项目详情
├─ /creations/[slug]         创作详情
└─ /resume                   简历页面
```

V1 内容类型：

```ts
export type CreationKind = "image" | "book" | "video" | "resume";

export type CreationStatus = "published" | "draft" | "featured";

export interface Creation {
  slug: string;
  kind: CreationKind;
  title: string;
  subtitle: string;
  description: string;
  coverImage?: string;
  gallery?: string[];
  videoUrl?: string;
  documentUrl?: string;
  publishedAt?: string;
  tags: string[];
  status: CreationStatus;
}
```

说明：

- `image` 类型优先使用 `gallery` 展示多图。
- `book` 类型使用 `coverImage`、`documentUrl` 和后续可选章节数据。
- `video` 类型使用 `videoUrl`，V1 可支持外链或 iframe 地址。
- `resume` 类型可以作为创作入口的一张卡片，但正式内容放在 `/resume`。

## 4. 技能与插件使用策略

后续执行时按阶段使用技能，不为了使用工具而引入无关流程。

- `frontend-design-direction`：用于首页“创作档案”和详情页视觉方向，保证不破坏现有风格。
- `react-best-practices` 或 `build-web-apps:react-best-practices`：用于组件拆分、props 类型、客户端组件边界。
- `vercel:nextjs`：用于 App Router、metadata、static params、图片配置等 Next.js 细节。
- `deliver-acceptance-criteria`：每个阶段完成后对照验收标准检查。
- `frontend-testing-debugging`、`browser-qa` 或 `playwright`：用于视觉和交互验证。
- Cloudflare 插件：仅在进入媒体托管阶段时使用，重点查询 R2、Images、Stream 的真实能力和限制。

## 5. 分阶段执行计划

### 阶段 0：基线确认

目标：确认当前仓库处于可改造状态，避免在不稳定基础上叠功能。

涉及文件：

- 不改文件。

执行动作：

1. 检查 `git status --short`，确认是否有用户未提交改动。
2. 运行 `npm run typecheck`。
3. 运行 `npm test`。
4. 必要时运行 `npm run build`，确认生产构建没有隐藏问题。

验收标准：

- Given 当前仓库没有本次任务产生的改动，When 运行类型检查和测试，Then 命令应通过。
- Given 存在用户改动，When 进入实现阶段，Then 不回滚用户改动，只在相关文件上最小修改。

### 阶段 1：新增创作内容模型

目标：建立项目以外的内容数据源，让后续页面都从结构化数据读取。

建议新增或修改：

- `data/types.ts`
- `data/creations.ts`
- `data/creations.test.ts`

执行动作：

1. 在 `data/types.ts` 增加 `CreationKind`、`CreationStatus`、`Creation`、`CreationCategory` 类型。
2. 新增 `data/creations.ts`，导出 `creationCategories`、`allCreations`、`getCreationBySlug`。
3. 新增测试，覆盖：
   - slug 唯一。
   - detail 链接可生成。
   - 必填字段非空。
   - 不同类型的关键字段校验，例如 `image` 至少有 `coverImage` 或 `gallery`。

验收标准：

- Given 数据文件中有图片、书、视频、简历四类样例，When 调用 `allCreations`，Then 可以得到扁平化列表。
- Given 一个存在的 slug，When 调用 `getCreationBySlug`，Then 返回对应创作项。
- Given 一个不存在的 slug，When 调用 `getCreationBySlug`，Then 返回 `undefined`。
- Given 运行 `npm test`，When 校验创作数据，Then 不允许空标题、重复 slug 或非法类型。

注意：

- 样例内容必须明确标注为占位或示例，不伪装成真实作品。
- 如果没有真实素材，优先使用本地占位路径约定，不临时编造个人作品经历。

### 阶段 2：首页增加“创作档案”区块

目标：首页出现清晰的创作入口，但不挤压项目中心的主轴。

建议新增或修改：

- `components/Creations.tsx`
- `app/page.tsx`
- `components/Navbar.tsx`
- `locales/zh-CN.ts`

执行动作：

1. 新增 `Creations` 组件，位置放在 `Projects` 之后、`Timeline` 之前。
2. 组件使用现有 `SectionHeader`、暗色卡片、细边框、主色强调，不新建一套视觉系统。
3. 首页显示四类入口：图片作品、书与长文、视频、简历。
4. 导航增加“创作档案”锚点 `#creations`。
5. 移动端菜单和 active section 逻辑同步支持新锚点。

验收标准：

- Given 用户打开首页，When 滚动到项目中心之后，Then 可以看到“创作档案”区块。
- Given 用户点击导航“创作档案”，When 页面滚动完成，Then 目标区块顶部不被固定导航遮挡。
- Given 用户在手机宽度打开菜单，When 点击“创作档案”，Then 菜单关闭并滚动到对应区块。
- Given 某个创作条目有详情链接，When 用户点击，Then 进入 `/creations/[slug]`。

设计要求：

- 卡片不是项目表格的复制版，要体现内容类型差异。
- 图片类卡片突出画面比例。
- 书类卡片突出封面和阅读状态。
- 视频类卡片突出播放入口。
- 简历类卡片突出可信履历和下载入口。

### 阶段 3：新增创作详情页

目标：让不同创作类型有独立详情页，并具备基础 SEO。

建议新增或修改：

- `app/creations/[slug]/page.tsx`
- `app/creations/[slug]/loading.tsx`
- `components/SmartLink.tsx` 如现有能力不足再改
- `locales/zh-CN.ts`

执行动作：

1. 使用 `generateStaticParams` 静态生成所有创作详情页。
2. 使用 `generateMetadata` 为每个创作生成 title、description、Open Graph 图片。
3. 根据 `kind` 渲染不同详情区域：
   - `image`：主图、图集、说明、标签。
   - `book`：封面、简介、阅读或下载链接。
   - `video`：播放器区域、简介、外链。
   - `resume`：引导到 `/resume`。
4. 不存在的 slug 使用 `notFound()`。

验收标准：

- Given 有效 slug，When 访问 `/creations/[slug]`，Then 页面展示对应标题、描述、类型和主要内容。
- Given 无效 slug，When 访问 `/creations/not-exist`，Then 返回 404 页面。
- Given 创作项有封面图，When 页面生成 metadata，Then Open Graph 图片使用该封面。
- Given 创作项没有封面图，When 页面生成 metadata，Then 使用站点默认图或不输出无效图片。

### 阶段 4：新增独立简历页

目标：把“经历与教育”升级成可投递、可分享、可下载的简历页面。

建议新增或修改：

- `app/resume/page.tsx`
- `data/resume.ts`
- `locales/zh-CN.ts`
- 可选：`public/resume/resume.pdf`

执行动作：

1. 新增结构化简历数据，包含简介、核心技能、项目经历、工作经历、教育经历、联系方式。
2. `/resume` 页面使用偏文档式布局，减少装饰，便于阅读和打印。
3. 提供 PDF 下载入口；如果 PDF 暂未提供，按钮显示为“PDF 准备中”或隐藏。
4. 从“创作档案”简历卡片和导航可进入 `/resume`。

验收标准：

- Given 用户访问 `/resume`，When 页面加载完成，Then 可以在首屏看到姓名、身份、联系方式和核心能力。
- Given 用户点击 PDF 下载，When PDF 文件存在，Then 浏览器开始下载或打开 PDF。
- Given PDF 文件不存在，When 页面渲染，Then 不出现失效下载链接。
- Given 用户打印页面，When 使用浏览器打印，Then 内容顺序保持可读。

注意：

- 简历内容不要臆造。没有确认的信息只能使用已有站点数据或标注待补充。
- 如果涉及真实手机号、住址等敏感信息，默认不公开展示。

### 阶段 5：资产与媒体策略

目标：明确图片、PDF、视频如何存放，避免把大文件随意塞进仓库。

V1 策略：

- 小图、封面、PDF 可以放 `public/`。
- 大量图片不直接长期放仓库，先预留迁移路径。
- 视频默认使用外链或嵌入播放器，不把大视频提交到 Git。

建议目录：

```txt
public/
└─ media/
   ├─ creations/
   │  ├─ images/
   │  ├─ books/
   │  └─ videos/
   └─ resume/
      └─ resume.pdf
```

中期策略：

- 图片多起来后，迁移到 Cloudflare R2 或 Cloudflare Images。
- 视频体积大或需要稳定播放时，迁移到 Cloudflare Stream。
- 迁移后再调整 `next.config.js` 的 `images.remotePatterns`。

验收标准：

- Given 使用本地图片路径，When 页面通过 Next.js 渲染，Then 不需要额外 remotePatterns。
- Given 使用外部图片域名，When 使用 `next/image`，Then `next.config.js` 必须包含对应安全域名。
- Given 视频文件超过合理仓库体积，When 添加视频内容，Then 使用外部托管地址而不是提交视频文件。

### 阶段 6：SEO、sitemap 与基础质量

目标：让新增页面能被正确索引，且不破坏已有项目 SEO。

建议新增或修改：

- `app/sitemap.ts`
- `data/site.ts`
- `app/opengraph-image.tsx` 如需要统一品牌图再改
- 相关测试文件

执行动作：

1. `sitemap.ts` 增加 `/creations/[slug]` 和 `/resume`。
2. `siteConfig.description` 适度从“项目中心”扩展到“项目与创作档案”。
3. 创作详情页 metadata 按类型生成更准确描述。
4. 保持 robots 逻辑不变，除非发现新增路由需要特殊处理。

验收标准：

- Given 运行 sitemap 生成逻辑，When 存在创作数据，Then sitemap 包含所有创作详情 URL。
- Given 访问任一创作详情页，When 查看 metadata，Then title 和 description 与该内容匹配。
- Given 运行 `npm run typecheck`、`npm test`、`npm run build`，Then 全部通过。

### 阶段 7：浏览器验证与视觉修正

目标：确认桌面端和移动端真实可用，不只停留在类型检查通过。

执行动作：

1. 启动本地开发服务。
2. 用浏览器或 Playwright 检查：
   - 首页桌面端。
   - 首页移动端。
   - 创作详情页。
   - 简历页。
   - 404 场景。
3. 检查文本是否溢出、卡片是否嵌套过重、图片是否变形、按钮是否可点击。

验收标准：

- Given 视口宽度为手机尺寸，When 打开首页，Then 创作区块内容不横向溢出。
- Given 视口宽度为桌面尺寸，When 打开首页，Then 项目中心和创作档案视觉层级清晰。
- Given 用户使用键盘导航，When Tab 到新增链接和按钮，Then 焦点态可见。
- Given 用户开启 reduced motion，When 浏览新增区块，Then 不出现强制动画。

## 6. 推荐执行顺序

严格按以下顺序推进：

1. 阶段 0：基线确认。
2. 阶段 1：内容模型和测试。
3. 阶段 2：首页创作区块和导航。
4. 阶段 3：创作详情页。
5. 阶段 4：简历页。
6. 阶段 6：SEO、sitemap、构建验证。
7. 阶段 7：浏览器视觉验证。
8. 阶段 5：真实资产托管策略，等有真实图片、PDF、视频后再执行。

阶段 5 已完成本地目录和文档收尾，真实素材托管迁移仍等待图片、PDF、视频等实际文件确认。先用本地小样例跑通结构，再决定是否接 Cloudflare。

## 7. 每一步的固定工作流

每个阶段都按同一套流程执行：

1. 读相关源码和现有测试。
2. 说明将修改的文件和原因。
3. 使用最小改动实现。
4. 补或改对应测试。
5. 运行验证命令。
6. 如涉及 UI，启动本地服务并做浏览器检查。
7. 汇报改动、验证结果和下一步。

默认验证命令：

```bash
npm run typecheck
npm test
npm run build
```

如果只完成数据层或小组件，可以先运行更窄的命令，但阶段结束前必须跑完整验证。

## 8. 风险与处理

| 风险 | 影响 | 处理 |
| --- | --- | --- |
| 把所有内容都塞进 `Project` | 后续页面语义混乱，组件越来越难维护 | 单独建 `Creation` 模型 |
| 没有真实素材时硬编内容 | 个人网站可信度下降 | 使用明确占位，等待真实内容确认 |
| 图片和视频直接大量提交仓库 | 仓库变重，部署变慢 | 大文件走外部托管 |
| 首页模块太多导致首屏杂乱 | 访问者不知道重点 | 项目中心仍是主轴，创作档案放在项目后 |
| 详情页模板过度抽象 | 代码复杂但体验普通 | 类型统一，渲染按类型分支 |
| 简历暴露敏感信息 | 隐私风险 | 默认只展示邮箱、GitHub、公开项目 |

## 9. 暂不做的内容

V1 不做：

- 后台 CMS。
- 登录和上传。
- 在线编辑器。
- 付费阅读或会员系统。
- 评论系统。
- 视频转码服务。
- 自动从 GitHub 或云盘同步内容。

这些都可以后续加，但不应该阻塞第一版创作档案上线。

## 10. 待你确认的问题

开始实现前，最好确认以下问题：

1. “创作档案”这个名称是否满意，还是改成“作品库”“创作集”“个人档案馆”。
2. 简历是否需要公开 PDF 下载。
3. 图片作品是偏 AI 绘画、摄影、设计图，还是混合展示。
4. 书是已经完成的一本书，还是持续连载的长文。
5. 视频优先使用外链，还是希望后续接 Cloudflare Stream。

如果暂时不确认，也可以先按默认方案执行：名称用“创作档案”，简历 PDF 入口预留但不显示失效链接，图片/书/视频先用明确占位数据跑通结构。
