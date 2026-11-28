# 音箱控制演示 · 源码说明

导出自本地最新版（2026-11-27 20:19 部署版本，线上 JS `index-YgawLD53.js`）。

## 目录结构

```
src/
  App.jsx       # 全部界面与状态机（约 3000+ 行，核心逻辑都在这）
  styles.css    # 全部样式与主题变量
  main.jsx      # 入口
public/assets/  # 图片、音视频、图标等静态素材
index.html
package.json / package-lock.json
vite.config.js
assets-original/  # 从原线上站抓下来的原始打包产物（参考用，不参与构建）
```

未包含：`node_modules`（重新装）、`dist`（构建产物）、`_backup`、`_pdf_ref`（需求 PDF 参考图，太大，需要另发）。

## 跑起来

```bash
npm install
npm run dev      # 本地预览 http://127.0.0.1:5173/
npm run build    # 产物输出到 dist/
```

## 跨设备继续编辑

1. 解压到任意机器
2. `npm install` → `npm run dev`
3. 改 `src/App.jsx` / `src/styles.css`
4. `npm run build` 后把 `dist/` 整个覆盖到发布目录即可

注意：Node 建议 18+。
