// @ts-check
import { defineConfig } from 'astro/config';

// 纯静态输出：产物是可直传的静态文件，不需要 Cloudflare adapter
// 上线后把 site 改成正式域名，RSS 的绝对链接靠它
export default defineConfig({
  site: 'https://my-blog.1950054845.workers.dev',
  output: 'static',
});