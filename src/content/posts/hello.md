---
title: 第一篇
description: 建站说明，以及这个站怎么用
pubDate: 2026-12-02
tags: ['建站']
---

这是第一篇文章，用来验证构建、排序、RSS 都通了。

## 怎么写新文章

在 `src/content/posts/` 下新建一个 `.md` 文件，文件名就是 URL，比如 `hello.md` 会生成 `/posts/hello/`。

开头必须有这一段（frontmatter），少了会构建失败：

```markdown
---
title: 文章标题
description: 列表页显示的摘要
pubDate: 2026-12-02
tags: ['标签']
---
```

正文直接写 Markdown。代码、表格、引用都支持：

| 操作 | 命令 |
|---|---|
| 本地预览 | `npm run dev` |
| 构建 | `npm run build` |

## 草稿

frontmatter 加 `draft: true`，这篇文章就不会出现在列表和构建结果里。
