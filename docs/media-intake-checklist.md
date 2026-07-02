# 真实素材接入清单

状态：V1  
适用范围：图片作品、书稿/PDF、视频封面、简历 PDF、Showcase 动效背景

## 接入前确认

每个真实素材进入仓库或外部托管前，先确认：

- 素材是否有公开展示授权。
- 是否包含身份证、手机号、住址、未公开客户信息等敏感内容。
- 是否需要水印、裁剪、压缩或模糊处理。
- 是否需要长期稳定 URL。
- 是否会被搜索引擎索引。

不确定授权或隐私状态时，不提交到仓库。

## 仓库内素材预算

适合直接放入 `public/media/` 的素材：

| 类型 | 建议上限 | 说明 |
| --- | ---: | --- |
| 图片封面 | 300 KB | 优先 WebP/AVIF，保留必要清晰度 |
| 图片预览 | 500 KB | 少量精选图可以进仓库，大量作品走外部托管 |
| 视频封面 | 300 KB | 只放封面，不放视频源文件 |
| 简历 PDF | 2 MB | 仅包含公开信息 |
| 书稿 PDF | 5 MB | 适合样章或小体积公开版本 |

超过预算的素材默认走外部托管，不直接提交到 Git。

## 外部托管选择

图片数量少、以封面为主：继续使用 `public/media/`。

图片数量多、需要长期管理：使用 Cloudflare R2，并配置自定义域名。

图片需要多尺寸、压缩、水印或格式转换：使用 Cloudflare Images。

视频需要在线播放、转码和稳定嵌入：使用 Cloudflare Stream。

临时验证素材不要放生产域名；确认内容和授权后再迁移到正式路径。

## 命名约定

文件名使用小写英文、数字和短横线：

```txt
public/media/creations/images/aigc-city-study-cover.webp
public/media/creations/books/product-notes-sample.pdf
public/media/creations/videos/agent-demo-cover.webp
public/media/resume/resume-public.pdf
```

不要使用空格、中文文件名、日期流水号或含隐私信息的文件名。

## 数据接入

更新 `data/creations.ts` 或 `data/resume.ts` 时：

- `coverImage` 指向压缩后的封面。
- `gallery` 只放精选预览图，不放全量原图。
- `documentUrl` 只指向公开 PDF。
- `videoUrl` 优先使用外部播放器或 Stream iframe 地址。
- 暂未准备好的素材继续显示“准备中”，不要放失效链接。

## 验收

素材接入后至少运行：

```bash
npm run typecheck
npm test
npm run build
```

如果修改 Showcase 动效背景，还需要运行：

```bash
npm run optimize:showcase-assets
npm run test:e2e:showcase:budget -- --project=chromium
```
