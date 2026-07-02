# 媒体资产使用说明

状态：V1 本地结构已预留  
适用范围：创作档案图片、书稿文件、视频封面、简历 PDF

## 本地目录约定

小体积、适合随网站一起发布的静态文件放在 `public/media/`：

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

使用方式：

- 图片封面：`/media/creations/images/example-cover.jpg`
- 书稿文件：`/media/creations/books/example.pdf`
- 视频封面：`/media/creations/videos/example-cover.jpg`
- 简历 PDF：`/media/resume/resume.pdf`

## 仓库内适合放什么

可以放：

- 压缩后的封面图。
- 少量作品预览图。
- 小体积 PDF。
- 用于页面占位或演示的小文件。

不要放：

- 大量高清原图。
- 大视频文件。
- 未压缩设计源文件。
- 包含隐私信息或未公开授权的文件。

## 动效背景资产

首页 Showcase 动效背景保留压缩 PNG 兜底，并通过脚本生成 AVIF/WebP：

```bash
npm run optimize:showcase-assets
```

CSS 使用 `image-set` 优先加载 AVIF，其次 WebP，最后回退 PNG。修改 `public/showcase-*.png` 后必须重新运行脚本，同步生成现代格式并压缩 PNG 兜底，避免生产环境退回大体积 PNG。

## 数据文件怎么改

图片作品：

```ts
coverImage: "/media/creations/images/my-work-cover.jpg",
gallery: [
  "/media/creations/images/my-work-01.jpg",
  "/media/creations/images/my-work-02.jpg",
]
```

书稿：

```ts
coverImage: "/media/creations/books/book-cover.jpg",
documentUrl: "/media/creations/books/book.pdf",
```

视频：

```ts
coverImage: "/media/creations/videos/video-cover.jpg",
videoUrl: "https://example.com/embed/video",
```

简历 PDF：

```ts
export const resumePdf = {
  href: "/media/resume/resume.pdf",
  available: true,
} as const;
```

## 外部托管策略

当前站点支持先用本地静态文件跑通结构。真实素材变多之后，建议按类型迁移：

- 图片多或需要长期访问：Cloudflare R2，生产环境优先使用自定义域名公开访问。
- 图片需要统一压缩、变换、水印或多尺寸输出：Cloudflare Images，可和 R2 结合。
- 视频体积大或需要稳定播放：Cloudflare Stream，页面里使用 Stream iframe 地址。

根据 Cloudflare 文档：

- R2 public buckets 可以通过自定义域名或 `r2.dev` 开发子域名公开对象；生产访问建议使用自定义域名，`r2.dev` 更适合非生产流量。
- Cloudflare Stream 提供可嵌入的播放器 iframe，也支持用 HLS/DASH 接入自定义播放器。

参考：

- [Cloudflare R2 Public Buckets](https://developers.cloudflare.com/r2/buckets/public-buckets/)
- [Cloudflare Stream Player](https://developers.cloudflare.com/stream/viewing-videos/using-the-stream-player/)
- [Cloudflare Images 与 R2](https://developers.cloudflare.com/images/tutorials/optimize-user-uploaded-image/)

## 迁移到外部域名后的注意事项

如果继续使用 `next/image` 渲染外部图片，必须在 `next.config.js` 的 `images.remotePatterns` 中加入新域名。不要直接把任意外部域名放进去，只允许实际托管资产的域名。

视频文件不要直接提交到 Git。视频页面优先使用 `videoUrl` 指向外部播放器或嵌入地址。

真实素材进入仓库或外部托管前，按 [真实素材接入清单](media-intake-checklist.md) 检查授权、隐私、体积预算和命名。
