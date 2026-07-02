# 动效技能与动态库调研记录

保存日期：2026-07-01

## 背景

本记录用于后续制作“英文二进制情书 / Binary Love Letter”动画模式时参考。这里区分三类内容：

- Skill：指导 Codex 如何正确写某类动画或做视觉判断，本身通常只是文本规则文件。
- Plugin / MCP：给 Codex 增加浏览器控制、截图、验证、部署等操作能力。
- Runtime Library：真正安装进项目并运行在网站里的动态库，例如 `GSAP`、`framer-motion`、`Three.js`、`Lottie`。

结论：Skill 和插件本身通常很小，真正占用磁盘和影响前端包体的是 Runtime Library。

## 当前项目状态

当前项目已经安装：

- `framer-motion@10.16.16`
- 本地实测 `node_modules/framer-motion` 占用约 `2.01 MB`

因此动画情书第一版可以直接使用现有能力：`React + framer-motion + CSS + Canvas`，不需要先新增动态库。

## 外部技能资源

以下是可作为后续参考或安装的技能资源：

| 资源 | 用途 | 仓库或说明体积 |
| --- | --- | ---: |
| [GSAP Skills](https://github.com/greensock/gsap-skills) | 指导 Codex 正确使用 `GSAP` 时间线、插件、性能模式 | 约 `122 KB` |
| [R3F Skills](https://github.com/EnzeD/r3f-skills) | 指导 Codex 正确写 `React Three Fiber` / `Three.js` 3D 场景 | 约 `54 KB` |
| [Motion AI Kit](https://motion.dev/docs/ai-kit) | `Motion` 官方 AI 动画上下文、示例和审计能力 | 需要 Motion+ |
| [LottieFiles Motion Design Skill](https://github.com/LottieFiles/motion-design-skill) | 动效导演思路、节奏、缓动、情绪编排 | 约 `34 KB` |

本地已可用的相关技能包括：

- `high-end-visual-design`
- `design-taste-frontend`
- `gpt-taste`
- `react-performance`
- `playwright`
- `browser-qa`
- `imagegen-frontend-web`
- `build-web-apps:frontend-app-builder`
- `build-web-apps:frontend-testing-debugging`
- `build-web-apps:react-best-practices`

## 动态库磁盘占用

以下数据来自 2026-07-01 的 `npm view` 查询与临时目录安装实测。实测过程未修改当前项目依赖。

| 组合 | `node_modules` 实测占用 | 备注 |
| --- | ---: | --- |
| 当前已有 `framer-motion@10.16.16` | 约 `2.01 MB` | 已在项目中，新增成本为 0 |
| `gsap` | 约 `5.97 MB` | 性价比高，适合电影片头式时间线动画 |
| `motion` 最新版 | 约 `8.69 MB` | 依赖 `framer-motion`，当前项目暂不需要重复引入 |
| `lottie-web` | 约 `24.24 MB` | 适合播放设计师导出的 Lottie 动画 |
| `three + @react-three/fiber@8.18.0` | 约 `25.89 MB` | 适合 3D 信封、空间粒子、镜头推进 |
| `three + @react-three/fiber@8.18.0 + @react-three/drei@9.122.0` | 约 `142.66 MB` | 功能强但明显偏重，不建议第一版使用 |

补充：当前项目使用 React 18，适合的 R3F 版本是 `@react-three/fiber@8`；最新版 R3F 更偏 React 19 生态，不能盲目升级。

## 推荐路线

第一阶段：不新增动态库

- 使用现有 `framer-motion`、CSS 动画和 Canvas。
- 做“动画情书”模式：二进制流、光墨、信纸展开、心跳线、8-10 秒循环剧情。
- 新增成本最低，风险最低。

第二阶段：加入 `GSAP`

- 适合更复杂的片头级时间线：暗场蓄力、光门启动、二进制解码、信纸展开、品牌扫光、循环回落。
- 建议配合 `GSAP Skills` 使用，减少 API 误用和动画结构混乱。
- 磁盘新增约 `6 MB`，可接受。

第三阶段：谨慎加入 `Three.js / R3F`

- 仅在需要 3D 信封、空间镜头、漂浮二进制粒子场时引入。
- 优先只用 `three + @react-three/fiber@8`。
- 暂不建议直接加入 `@react-three/drei`，除非确实需要其高层组件。

## 对“Binary Love Letter”的建议选型

首版建议：

- 技能：`high-end-visual-design`、`gpt-taste`、`react-performance`、`playwright`、`browser-qa`
- 动态库：沿用现有 `framer-motion`
- 技术实现：CSS 关键帧 + Canvas 二进制粒子 + React 状态开关
- 验证方式：Playwright 截图、桌面/移动端视觉检查、Reduced Motion 静态海报态

升级版建议：

- 增加 `GSAP`
- 增加 `GSAP Skills`
- 用时间线统一管理 8-10 秒剧情循环

暂缓项：

- `Three.js / R3F`：除非明确要 3D 空间化情书。
- `Lottie`：除非有现成设计稿或 AE 导出的动画素材。
- `Drei`：除非 R3F 场景复杂到需要其组件库，否则暂不引入。
