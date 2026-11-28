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

## 与 GitHub 同步（源码单一来源）

本目录已经是本地 git 仓库（分支 `main`）。首次接入：

```bash
git remote add origin https://github.com/<用户名>/<仓库名>.git
git push -u origin main      # 首次会弹窗要求登录 / 粘贴 Personal Access Token
```

之后每次改动：

```bash
git pull --rebase      # 先取线上最新源码
# ……改 src/App.jsx / src/styles.css……
npm run build          # 本地自检
git add -A && git commit -m "说明这次改了什么"
git push
```

## 别人怎么预览

GitHub 仓库页面只展示代码，不能直接运行网页。要"点链接就能玩"：

- **GitHub Pages**（免费，但仓库必须 public）：仓库 Settings → Pages → Source 选 `GitHub Actions`，
  推送后 `.github/workflows/deploy-pages.yml` 会自动构建，地址为
  `https://<用户名>.github.io/<仓库名>/`。
  注意工作流里 `VITE_BASE` 已按"项目页子路径"设好；若仓库名是 `<用户名>.github.io`，改成 `/`。
- **Vercel / Netlify**（免费，支持私有仓库）：导入仓库即可，自动给出 `xxx.vercel.app` 链接。
- 现有 WorkBuddy 托管链接与此并存，互不影响。
