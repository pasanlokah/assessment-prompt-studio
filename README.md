# 素養評量 Prompt Studio｜國小教師跨領域命題與審題工作台

基於十二年國教國小領域課綱精神與現場定期評量審題檢核實務設計的標準前端專案（React + Vite），協助國小教師編譯高品質「試題生成 Prompt」與「國小專業二次審題 Prompt」。

## 本機開發與建置

```bash
npm install
npm run dev      # 啟動本機開發伺服器
npm run build    # 輸出靜態網頁至 dist/
npm run preview  # 預覽建置結果
```

## 部署方式

本專案為純前端靜態應用（`vite.config.js` 已設定 `base: './'`），建置後的 `dist/` 資料夾可直接部署至：
- **GitHub Pages**（上傳 `dist/` 或設定 GitHub Actions）
- **Cloudflare Pages**（Build command: `npm run build`，Output directory: `dist`）
- **Vercel**（Framework Preset: Vite，Output directory: `dist`）

## 專案結構

- `src/data/promptTemplates.js`：8 種試題設計模式、12 種情境靈感、12 種國小多元題型、國小校內檢核加強模組與多領域範例
- `src/utils/promptBuilder.js`：階段一生成 Prompt 編譯器、階段二審題修訂 Prompt 編譯器、可行配分試算與驗證
- `src/components/`：`Header.jsx`、`HomeGuideView.jsx`、`WorkspaceView.jsx`、`Footer.jsx`
- `src/styles/themes.css`：深淺色模式 × 3 種色系主題（山海青黛 / 溫潤紙墨 / 森林松綠）
