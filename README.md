# my-blog

Astro 静态博客。构建产物是纯 HTML/CSS，任何静态托管都能放。

## 跑起来

```bash
cd D:/my-blog
npm run dev        # http://localhost:4321 实时预览
npm run build      # 产物在 dist/
npm run preview    # 预览构建结果
```

## 改站点信息

`src/consts.ts` 改标题、描述、作者、导航；`astro.config.mjs` 里的 `site` 改成正式域名（RSS 里的绝对链接靠它）。

## 写文章

`src/content/posts/` 下新建 `.md`，文件名就是 URL（`hello.md` → `/posts/hello/`）：

```markdown
---
title: 标题
description: 列表页显示的摘要
pubDate: 2026-12-02
tags: ['标签']
---

正文。
```

frontmatter 的字段由 `src/content.config.ts` 校验，少 `title` 或 `pubDate` 会直接构建失败。加 `draft: true` 则不出现在列表和构建产物里。

## 目录

    astro.config.mjs        站点配置（site 域名）
    src/consts.ts           标题/描述/导航
    src/content.config.ts   文章集合的字段校验
    src/content/posts/      所有文章
    src/layouts/Base.astro  页面骨架（head、页头、页脚）
    src/pages/index.astro   首页列表
    src/pages/posts/[slug].astro  文章详情
    src/pages/about.astro   关于页
    src/pages/rss.xml.ts    RSS 订阅
    src/styles/global.css   全部样式（暗色，单文件）

## 部署（Cloudflare Pages）

1. 推到 GitHub：`git remote add origin <仓库地址> && git push -u origin main`
2. Cloudflare 控制台 → Workers & Pages → Create → Pages → 连接该仓库
3. 构建命令 `npm run build`，输出目录 `dist`
4. 之后每次 push 自动部署，免费域名 `<项目名>.pages.dev`
5. 绑自己的域名：域名商加 CNAME → Cloudflare 里加 Custom domain，自动签证书

## 后期想加的

- 评论：giscus（基于 GitHub Discussions，免费无后端）
- 搜索：Pagefind（构建后生成纯前端索引）
- 代码高亮：`astro-expressive-code`
- 访问统计：Cloudflare Web Analytics（不用 cookie）
