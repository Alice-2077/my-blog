# 自动部署清单

本机已就绪：git 仓库已初始化并有 2 次提交，GitHub 网络通（1.1s），SSH key 已生成。
剩下 4 步需要你的账号操作。

## 1. 把公钥加到 GitHub

公钥（整行复制）：

    ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIH8s7w38nmIDd+1ZrZBnr/wInM+v+HnWIADJf18028Qh lanmeng-my-blog

打开 https://github.com/settings/keys → New SSH key → Title 随便填（如 my-blog-pc）→ Key 框粘贴上面整行 → Add SSH key。

加完验证（应回 `Hi <你的用户名>! You've successfully authenticated`）：

    ssh -T git@github.com

## 2. 建一个空仓库

https://github.com/new → Repository name 填 `my-blog` → Public（Pages 免费层要求公开）→
**不要勾** Add a README / .gitignore / license（勾了会跟你本地提交冲突）→ Create repository。

## 3. 推上去

在 D:\my-blog 下执行（把 <你的用户名> 换成 GitHub 用户名）：

    cd /d/my-blog
    git remote add origin git@github.com:<你的用户名>/my-blog.git
    git branch -M main
    git push -u origin main

## 4. 接 Cloudflare Pages

1. https://dash.cloudflare.com → Workers & Pages → Create → Pages → Connect to Git
2. 授权 GitHub，选择 my-blog 仓库
3. 构建设置：
   - Framework preset: Astro
   - Build command: `npm run build`
   - Build output directory: `dist`
   - 环境变量：暂时不用填（node 版本自动）
4. Save and Deploy，两分钟左右出 `<项目名>.pages.dev` 地址

之后每次 `git push` 自动重新构建上线。

## 5. 换成自己的域名（可选，但国内访问 pages.dev 不稳）

1. 域名商处加一条 CNAME：主机记录填 `blog`（或 `@`），值填 `<项目名>.pages.dev`
2. Cloudflare Pages 项目 → Custom domains → Set up a domain → 填你的域名
3. 证书自动签发，等几分钟

## 6. 发布新文章的日常

    cd /d/my-blog
    # 新建 src/content/posts/xxx.md，写好后
    git add -A && git commit -m "新文章：xxx" && git push

平时本地预览用 `npm run dev`（http://localhost:4321）。

## 说明

- 仓库里 `dist/` 和 `node_modules/` 已 gitignore，Cloudflare 每次自己构建
- 提交用的是仓库内临时身份 `lanmeng <lanmeng@local>`，想换真实邮箱可 `git config user.email ...`
- 域名和 site：上线后把 `astro.config.mjs` 里的 `site` 改成正式域名，RSS 链接才正确，然后 commit 一次
