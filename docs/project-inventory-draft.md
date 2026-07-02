# 本地项目盘点草稿

状态：草稿  
来源：扫描 `D:\AI\github氛围编程` 下带 `.git` 的本地仓库  
用途：准备把所有适合公开展示的项目接入个人网站

## 处理结论

本次本地扫描发现 25 个 Git 仓库候选。它们不是都应该进入网站：

- 已经接入网站的项目：优先补充真实截图、线上入口和更准确的项目说明。
- 可以新增的项目：需要补齐项目定位、公开状态、入口和素材。
- 需要人工确认的项目：名称或用途不够明确，不能直接公开展示。
- 应排除的项目：临时 worktree、重复目录、敏感方向或仅用于内部维护的目录。

## 已接入网站，后续补资料

| 本地目录 | 网站项目 | 当前判断 | 后续动作 |
| --- | --- | --- | --- |
| `studgoon` | StudGoon 短剧工具 | 已接入，远端为 `BinaryLoveLetter/studgoon` | 补充真实截图、演示说明、商品图接单流程截图 |
| `writ` | Writ 写作工具 | 已接入，远端为 `BinaryLoveLetter/writ` | 补充公开示例、配置说明、截图 |
| `Z1` | BinaryLoveLetter | 已接入，远端为 `BinaryLoveLetter/z1-portfolio` | 持续作为项目中心维护 |
| `z9` | Alaric | 已接入，README 标题为 Alaric | 补充演示脚本、架构说明、安装说明 |
| `A01` | MetaForge | 已接入，README 标题为 MetaForge | 确认是否就是网站中的 MetaForge，补案例数据 |
| `bofang` | 播放浏览器 | 已接入 | 补安装包、隐私说明、截图 |
| `zhongyi` | 中医知识库 | 已接入 | 补免责声明、数据来源、公开边界 |
| `Aihot` | Aihot | 已接入 | 确认当前线上入口和数据源状态 |

## 可考虑新增到项目中心

| 本地目录 | 识别到的名称 | 技术信号 | 建议分类 | 需要补充 |
| --- | --- | --- | --- | --- |
| `my-first-project` | OpenClaw Manager | Node，远端为 `zhaoqunliu5-commits/openclaw-manager` | 开发中项目 / 个人网站与实验 | 项目定位、截图、是否公开展示、线上或仓库入口 |
| `新建文件夹` | PromptGarden | Node，README 标题为 PromptGarden | 开发中项目 | 正式项目名、用途、是否与 AgentPrompt 重复 |
| `computer-sj` | AgentPrompt / 智联提示协议 | Python | 开发中项目 | 是否就是网站里的 AgentPrompt，是否合并而不是新增 |
| `Kaleido` | Kaleido | Node | 个人网站与实验 | 项目用途、截图、公开状态 |
| `wenziyouxi` | modao-lunhui | Node | 个人网站与实验 / 游戏实验 | 项目名、玩法、是否公开 |
| `xiangce` | xiangce | Node | 创作档案或项目中心待定 | 是图片作品集工具还是相册内容展示 |
| `yejiantongxing` | 夜间同行 · 线上同行 MVP | README 标题明确 | 已上线/开发中待确认 | 产品定位、是否公开、入口 |
| `youxi` | 温柔陪伴异步社交网游 | README 标题明确 | 游戏实验 | 项目状态、玩法说明、入口 |
| `内容爬虫` | 内容爬虫 | Python | 内部工具 / 开发中项目 | 是否能公开展示、数据合规边界 |
| `提示词反推` | 提示词反推 | Python | AI 工具 / 开发中项目 | 是否与 PromptGarden/AgentPrompt 合并 |
| `shichangdiaoyan` | 市场调研工具 | Python | 内部工具 / 开发中项目 | 用途、数据来源、是否公开 |

## 需要人工确认或默认不接入

| 本地目录 | 原因 | 建议 |
| --- | --- | --- |
| `宿配` | 名称不够明确，可能涉及业务或隐私数据 | 先确认用途和公开边界 |
| `宿配-codex-worktree-20260623-141955` | 明显是 Codex worktree | 不接入 |
| `AgentReview` | 缺少 README 和技术信号 | 先确认用途 |
| `newhuman-hub-manager` | 可能是 NewHuman Hub 管理端或内部工具 | 确认是否合并进 NewHuman Hub |
| `RGP` | 缺少 README 和技术信号 | 先确认用途 |
| `comfyui` | 可能是第三方工具或本地工作流目录 | 不直接作为项目，除非有自研内容 |

## 推荐下一批接入顺序

1. `OpenClaw Manager`：有远端仓库和包名，适合作为新增项目。
2. `PromptGarden` / `AgentPrompt` / `提示词反推`：先去重，合并成一个提示词与 Agent 工具项目矩阵。
3. `夜间同行`、`温柔陪伴异步社交网游`、`modao-lunhui`：作为游戏/陪伴类实验项目组。
4. `Kaleido`、`xiangce`：确认是否属于创作档案工具或视觉作品展示。
5. `内容爬虫`、`市场调研工具`：只有在数据来源和合规边界明确后再公开。

## 接入前需要你确认的问题

请优先确认下面几项：

1. 哪些项目一定要公开展示？
2. 哪些项目只能写“开发中”，不能放线上入口？
3. `PromptGarden`、`AgentPrompt`、`提示词反推` 是否是同一方向，是否合并展示？
4. `OpenClaw Manager` 是否可以公开展示远端仓库或线上入口？
5. `宿配`、`内容爬虫`、`市场调研工具` 是否包含敏感数据或不适合公开的业务内容？

确认后，再按 [全量项目接入模板](project-intake-template.md) 补齐字段并写入 `data/projects.ts`。
