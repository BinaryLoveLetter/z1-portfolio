# 本地项目去重映射表

状态：当前版  
更新时间：2026-07-04  
来源：`D:\AI\github氛围编程` 本地目录、`data/projects.ts`、`public/media/projects`  
用途：判断哪些项目已经截图并接入 Z1，哪些只是重复目录、资料目录或后续候选。

## 结论

当前 Z1 已接入 32 个项目。大部分核心项目已经完成截图和详情页接入，后续不应该按目录名继续重复截图。

真正还值得单独排查的候选很少，优先级如下：

1. `MCP`：是 Alaric 专用 MCP 插件，默认应合并到 Alaric 文案；只有在确认要单独展示插件时才新增。
2. `A02\my-awesome-platform`：像项目集成平台或旧版门户，需确认不是 Z1/项目中心的重复方案。

其余目录多数已经被现有项目覆盖，或是临时 worktree、部署资料、依赖缓存、安全研究资料，不建议直接做成公开项目。

## 已接入并已有截图

| 本地目录 | 网站项目 | slug | 截图状态 | 判断 |
| --- | --- | --- | --- | --- |
| `writ` | Writ 写作工具 | `writ` | 6 张轮播图 | 已完成；原 Render 入口当前 404，已暂改联系入口，后续恢复线上服务 |
| `studgoon` | StudGoon 短剧工具 | `studgoon` | 5 张轮播图 | 已完成，已补商品接单区等截图；原正式子域名当前 DNS 解析失败，已暂改联系入口 |
| `Aihot` | Aihot | `aihot` | 3 张轮播图 | 已完成，已补热点列表和详情；原线上入口当前解析异常，已暂改联系入口 |
| `zhongyi` | 中医知识库 | `zhongyi` | 4 张轮播图 | 已完成，注意免责声明和数据来源 |
| `computer-sj` | AgentPrompt 智联提示协议 | `agentprompt` | 3 张轮播图 | 已覆盖，不要再按 `computer-sj` 新增项目 |
| `z9` | Alaric | `alaric` | 4 张轮播图，素材目录另有 1 张备用图 | 已覆盖 |
| `bofang` | 播放浏览器 | `bofang-browser` | 7 张轮播图 | 已完成 |
| `my-first-project` | OpenClaw Manager | `openclaw-manager` | 2 张轮播图 | 已补仪表盘和 Agent 运维页；真实 WSL/OpenClaw 集成仍需部署前处理 |
| `Kaleido` | Kaleido | `kaleido` | 4 张轮播图 | 已完成，已用测试账号进入内页截图 |
| `新建文件夹` | PromptGarden | `promptgarden` | 4 张轮播图 | 已覆盖，不要按目录名新增 |
| `xinlixue\becoming-psych-app` | 成为心理成长 App | `becoming-psych` | 6 张轮播图 | 已覆盖 |
| `短视频\short_video_hub` | 短视频内容中台 | `short-video-hub` | 5 张轮播图 | 已覆盖；`short_video_hub_kuaishou` 默认看作扩展/分支 |
| `赚钱项目\claw-brain` | Claw-brain | `claw-brain` | 5 张轮播图 | 已覆盖，不要按“赚钱项目”新增 |
| `z10\claude-code-rebuilt` | Claude Code Rebuilt | `claude-code-rebuilt` | 3 张轮播图 | 已覆盖 |
| `pachong\SecureCrawler-Suite-Complete\SecureCrawler-Suite` | SecureCrawler | `securecrawler` | 3 张轮播图 | 已覆盖；公开文案需保持授权范围和安全边界 |
| `毕业设计` | 毕业设计电商视觉套件 | `ecommerce-thesis-kit` | 3 张轮播图 | 已覆盖 |
| `提示词反推` | 提示词反推 | `prompt-reverse` | 3 张轮播图 | 已补上传、参数设置和真实分析结果页 |
| `宿配` | 宿配 | `supei` | 5 张轮播图 | 已覆盖，公开前需复核小程序配置和演示数据 |
| `newhuman-hub-manager` | NewHuman Hub Manager | `newhuman-hub-manager` | 4 张轮播图 | 已覆盖 |
| `shichangdiaoyan` | AI 媒体管家 | `ai-media-butler` | 5 张轮播图 | 已覆盖，不要按“市场调研”误判为新项目 |
| `内容爬虫` | ContentCrawler | `content-crawler` | 3 张轮播图 | 已覆盖 |
| `yejiantongxing` | 夜间同行 | `yejian-tongxing` | 3 张轮播图 | 已覆盖 |
| `xiangce` | AI 相册提示词采集库 | `ai-prompt-album` | 3 张轮播图 | 已覆盖 |
| `comfyui` | ComfyUI Hub | `comfyui-hub` | 3 张轮播图 | 已覆盖 |
| `RGP` | 深渊原潮 | `abyssal-tide-rgp` | 3 张轮播图 | 已覆盖；本批未重跑 Unity Editor |
| `youxi` | 灯塔岛 | `lighthouse-island` | 3 张轮播图 | 已覆盖；客户端仍需 Unity Editor 验证 |
| `claudecodejineng` | Claude Code 技能小仓库 | `claude-code-skills-lab` | 3 张轮播图 | 已覆盖 |
| `A01` | MetaForge | `metaforge` | 3 张轮播图 | 已覆盖，不要按 `A01` 新增 |
| `Solitary Memo` | Solitary Memo / 氛记 AuraFlow | `solitary-memo` | 4 张轮播图 | 已覆盖 |
| `wenziyouxi` | 魔道轮回 | `modao-lunhui` | 4 张轮播图 | 已覆盖 |
| `fuwuqi\cloud-deals` | CloudDeals | `cloud-deals` | 3 张轮播图 | 已覆盖；生产公开前需修复 dev-only StrictMode 请求状态并配置生产 Redis/Celery |

## 已接入但仍缺真实项目截图

| 网站项目 | slug | 当前状态 | 建议 |
| --- | --- | --- | --- |
| NewHuman Hub | `newhuman-hub` | 5 张轮播图 | 已补本地主站演示截图，覆盖登录首页、Agent 探索、Agent 管理、Agent 档案和质量审查；`https://newhuman.lzq0325.icu` 当前静态资源 404，已暂改联系入口，待重新发布修复后恢复 |
| BinaryLoveLetter | `z1` | 6 张轮播图 | 已补网站本体真实截图，覆盖首页、项目中心、详情页、创作档案、简历和联系区 |

## 不建议作为新项目重复接入

| 本地目录 | 原因 | 处理方式 |
| --- | --- | --- |
| `Solitary Memo1` | 目录结构像 IDE/JBR 运行环境，不是项目源码 | 跳过 |
| `宿配-codex-worktree-20260623-141955` | 明确是临时 worktree | 跳过 |
| `pachong` | 已覆盖 SecureCrawler，另有 AI HOT 相关历史记录和缓存 | 不新增；只作为 SecureCrawler/AI HOT 的历史资料 |
| `短视频\short_video_hub_kuaishou` | 更像短视频中台的扩展路线或交接资料 | 合并到 `short-video-hub` |
| `z10\desktop-ui` | 更像 Claude Code Rebuilt 的局部界面或实验目录 | 合并到 `claude-code-rebuilt` |
| `codexjineng` | 大型 Codex 技能/插件索引，混合外部参考内容 | 不直接公开；如要展示，需先整理成自研技能资产 |
| `claudecodechajian` | 大型 Claude Code 插件/技能索引，混合外部参考内容 | 不直接公开；如要展示，需先整理成自研技能资产 |
| `白帽` | 安全与 LLM 越权逆向资料集合，含敏感研究方向 | 不直接作为公开项目；最多做高层研究能力描述 |
| `越权逆向` | 安全逆向资料，公开风险高 | 跳过或只做内部资料 |
| `服务器连接` | 服务器资产、连接和部署资料，可能包含敏感信息 | 不进入项目中心 |
| `_deployment_docs` | 部署和密钥相关文档索引 | 不进入项目中心 |
| `_tools` | 本地工具和运行时 | 不进入项目中心 |
| `.claude`、`codex_active`、`config`、`output`、`~` | 配置、缓存或空目录 | 跳过 |

## 待确认候选

| 本地目录 | 初步识别 | 当前建议 |
| --- | --- | --- |
| `MCP` | `package.json` 描述为 Alaric AI 编程智能体专用 MCP 插件 | 默认合并到 Alaric；若要突出 MCP 插件能力，再单独新增 |
| `A02\my-awesome-platform` | 多项目集成平台和 `z1-portal` 旧版/并行方案 | 先确认是否是旧方案或集成壳，不急着截图 |
| `AgentReview` | 只有极少文件和 `.git`，用途不明确 | 先跳过，除非后续确认业务价值 |

## 下一步建议

1. 不再按根目录逐个截图，先看这张映射表。
2. 下一批优先判断 `MCP` 是否单独展示；如果不单独展示，就转向补强已有弱项。
3. 顺手补强已有弱项：`openclaw-manager`、`prompt-reverse`、`newhuman-hub`、`z1` 的截图数量或真实性。
4. 安全、服务器、部署、技能索引类目录先不公开，避免把内部资料误包装成产品。
