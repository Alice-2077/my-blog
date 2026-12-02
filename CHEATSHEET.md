# 改站速查

改完都要走一遍：本地 `npm run dev` 看效果（http://localhost:4321）→ 满意后 `git add -A && git commit -m "说明" && git push` → Cloudflare 一两分钟自动上线。

## 改什么 → 动哪个文件

| 想改的东西 | 文件 |
|---|---|
| 站名、描述、作者、顶部导航 | `src/consts.ts` |
| 正式域名（影响 RSS 绝对链接） | `astro.config.mjs` 的 `site` |
| 配色、字号、间距、行宽 | `src/styles/global.css`（全部变量在 `:root`） |
| 页头页脚、`<head>` 里的 meta | `src/layouts/Base.astro` |
| 首页布局和文章列表样式 | `src/pages/index.astro` |
| 关于页正文 | `src/pages/about.astro` |
| 文章 | `src/content/posts/*.md` |
| 文章必填字段规则 | `src/content.config.ts` |
| 部署配置（资源目录、项目名） | `wrangler.jsonc` |

## 常用改动示例

改站名：`src/consts.ts` 第 1 行

    export const SITE_TITLE = '陌蓝的记事本';

改主色：`src/styles/global.css` 里 `--accent: #7fb3ff;` 换成任意 hex。

加导航项：`src/consts.ts` 的 `NAV` 数组加一行 `{ href: '/tags/', label: '标签' }`（页面文件要自己建）。

改行宽：`global.css` 里三处 `max-width: 42rem;`（`main`、`header.site`、`footer.site`）一起改。

## 发文

新建 `src/content/posts/英文文件名.md`，文件名就是 URL 段：

    ---
    title: 标题
    description: 列表页显示的一行摘要，可以留空
    pubDate: 2026-12-02
    tags: ['标签']
    ---

    正文 Markdown。

`draft: true` 的文章不会出现在列表和构建产物里。

## 不要在仓库里改的

- `dist/`、`.astro/`、`node_modules/`：构建产物，已 gitignore
- `public/.assetsignore`：Cloudflare 打包时用，留着别动
