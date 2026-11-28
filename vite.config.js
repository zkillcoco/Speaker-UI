import { defineConfig } from "vite";

export default defineConfig({
  // 线上静态站点的资源落在域名根 /assets/ 下；用绝对 base 避免打包后 CSS 变量内的
  // 相对 url() 以样式表(/assets/index.css)为基准拼出 /assets/assets/... 导致 404。
  // GitHub Pages 这类子路径部署时，由 VITE_BASE 覆盖成 "/<仓库名>/"。
  base: process.env.VITE_BASE || "/",
  server: {
    host: "0.0.0.0",
    port: Number(process.env.PORT) || 5173,
    allowedHosts: true,
  },
});
