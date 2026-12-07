import { defineConfig } from "astro/config";

export default defineConfig({
  // 自定义域名 sangmu.me 挂在网站根上。不要改成 /me/，否则资源会 404。
  site: "https://sangmu.me",
  base: "/",
  output: "static",
  markdown: {
    shikiConfig: {
      theme: "github-dark",
    },
  },
  server: {
    port: 4477,
    host: true,
  },
});
