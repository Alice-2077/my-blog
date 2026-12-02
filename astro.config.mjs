// @ts-check
import { defineConfig } from 'astro/config';

// 上线时把 site 改成你的正式域名，RSS 和 sitemap 的绝对地址靠它
export default defineConfig({
  site: 'https://example.com',
});
