# 部署与回滚运行手册

状态：V1  
适用范围：BinaryLoveLetter 个人项目中心站点

## 部署前检查

本地或 CI 必须通过：

```bash
npm run preflight
```

如果本次发布包含真实图片、PDF、视频封面或 Showcase 背景素材，先按 [真实素材接入清单](media-intake-checklist.md) 检查授权、隐私和体积预算。

`npm run preflight` 默认会严格核对生产环境变量，并串联 lint、typecheck、unit test、audit、build 和关键 E2E。只做本地临时验证时可以加 `-- --skip-env`，正式上线不要跳过。

生产 smoke 使用 `next start`，并开启生产 CSP 断言：

```bash
$env:CI="1"
$env:PLAYWRIGHT_SERVER_COMMAND="npm run start -- -p 3000"
$env:PLAYWRIGHT_SKIP_CONTACT_SUBMIT="true"
$env:PLAYWRIGHT_EXPECT_STRICT_CSP="true"
npm run test:e2e:ci:main
```

如果修改了 `public/showcase-*.png` 动效背景，需要重新生成现代格式并压缩 PNG 兜底：

```bash
npm run optimize:showcase-assets
```

Showcase 视觉 E2E 会检查 Chromium 是否加载 AVIF/WebP 而不是 PNG，并限制动效背景首屏资源预算。

按场景单独验证时使用：

```bash
npm run test:e2e:showcase:smoke
npm run test:e2e:showcase:visual
npm run test:e2e:showcase:workbench
npm run test:e2e:showcase:budget
```

## 必需环境变量

生产联系表单发送邮件需要：

- `RESEND_API_KEY`
- `RESEND_FROM_EMAIL`
- `CONTACT_ALLOWED_ORIGINS`

生产安全建议配置：

- `CONTACT_REQUIRE_FORM_HEADER=true`
- `CONTACT_RATE_LIMIT_KEY_SALT`
- `UPSTASH_REDIS_REST_URL`
- `UPSTASH_REDIS_REST_TOKEN`

开启 Turnstile 时必须成对配置：

- `NEXT_PUBLIC_TURNSTILE_SITE_KEY`
- `TURNSTILE_SECRET_KEY`

## 上线后验证

部署完成后检查：

- 首页返回 `200`。
- `/api/live` 返回 `200`，只表示进程存活。
- `/api/health` 返回 `200`，表示上线所需配置处于 ready 状态，且响应不包含任何密钥值。
- 首页响应头包含 `Content-Security-Policy`、`X-Frame-Options`、`X-Content-Type-Options`、`Referrer-Policy`。
- 生产 `script-src` 限制为站内脚本和 Next.js 静态页所需的 inline script，且不包含 `'unsafe-eval'`。
- 移动端菜单可以打开并跳转到联系表单。

## 回滚路径

如果上线后出现页面不可用、联系表单大量失败或 CSP 阻断关键脚本：

1. 在托管平台回滚到上一个健康部署。
2. 保留失败部署的构建日志、运行日志和响应头样本。
3. 用本地生产 smoke 复现问题。
4. 修复后重新跑完整部署前检查。
5. 再次上线前确认 `/api/live`、`/api/health` 和首页响应头。

## 事故记录

每次生产故障至少记录：

- 发现时间和恢复时间。
- 影响页面或接口。
- 用户可见症状。
- 根因。
- 修复提交。
- 防止复发的测试或监控项。
