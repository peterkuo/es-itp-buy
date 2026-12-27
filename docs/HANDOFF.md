# es-itp-buy 接手紀錄

## 專案定位與地區標記
- **產品名稱**：西班牙各自治區購屋稅 ITP/AJD（ES Property Tax ITP/AJD）
- **Slug / Repo**：`es-itp-buy` / `peterkuo/es-itp-buy`
- **地區分類**：**(A) 類硬地區限定 App**，ISO 3166-1 alpha-2 地區代碼：**`ES`**（公開清單 `webApps` 標記 `data-region="ES"`）。
- **語系政策**：產品內文 UI 提供 `es` + `en`（其餘語系自動回退 `en`）；`tools/directory-names.json` 已填齊全 18 語系簡短名稱並附西班牙地區標示。
- **目前版本**：`v001 · Beta`（`version.js` 為 `v001`，頁首顯示 `v001 · Beta by TaiOne`）。

## 預覽編號與離線單檔
- 執行 `node tools/icons.mjs` 產生圖示、`node tools/prepare-preview.mjs` 確認 `v001` 並建置 `offline.html`。
- `offline.html` 為單檔零 CDN 離線包，保留 `#moreApps` 與 `#feedback` 精確外部白名單連結，含完整 MIT License。

## 本機預覽、測試與發布指令
```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/preview.mjs
```
共用庫品質閘門：
```sh
node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs es-itp-buy --strict
node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs es-itp-buy
```

## GitHub 儲存庫、Pages 與公開目錄狀態
- **目前狀態**：已完成本機開發、全數自動化驗收與乾淨本機 `git commit`（分支 `main`），**待 GH 發布員統一建倉、推送、啟用 Pages 與投遞 `directory-queue`**。
- **預期公開設定**：Public Repo `peterkuo/es-itp-buy`，分支 `main` `/` 根目錄 Pages，正式網址 `https://peterkuo.github.io/es-itp-buy/`，公開清單標記 `data-region="ES"` 與 `Beta`。
- **Local 測試清單**：已透過 `catalog.mjs --add es-itp-buy "ES Property Tax ITP/AJD"` 登記至 `webapp-kit/catalog.local`。

## 已測項目與結果
- `node tools/icons.mjs`：PASS（產出 `icons/app-180.png`、`192.png`、`512.png`）
- `node tools/prepare-preview.mjs`：PASS（`Preview v001`，同步產出 `offline.html`）
- `node --test tools/verify.mjs`：19/19 PASS（含 `calc.js` 馬德里/加泰隆尼亞累進/瓦倫西亞門檻/加那利群島 IGIC/邊界測試、`(A)` 類 `es`+`en` 語系回退、18 語系 `directory-names.json`、雙導流白名單 `#moreApps`+`#feedback`、SW 與離線一致性）
- `node C:\projects\webApp\webapp-kit\tools\stability-lint.mjs es-itp-buy --strict`：PASS（0 error, 0 warn）
- `node C:\projects\webApp\webapp-kit\tools\stability-smoke.mjs es-itp-buy`（於 `concurrency-gate` 槽位保護下執行並立即釋放）：PASS（5/5 gates）

## 免責與法規常數依據
- 主畫面結果區與「？」說明頁均明示「僅供本機試算參考，非正式法律／稅務／財務意見」。
- 模型依據：2025–2026 西班牙 17 自治區＋休達／梅利利亞之 ITP、IVA 10%（加那利群島 IGIC 7%、休達／梅利利亞 IPSI 4%）、AJD 印花稅與公證／登記／代書（Notaría, Registro, Gestoría）規準估算；另依 Ley 5/2019 註明房貸 AJD 由銀行負擔，並提醒 *valor de referencia* 計稅原則。

## 已知限制與下一步
- 自治區減免稅率（Tipo reducido）各省設有不同年齡、所得、VPO 或房價上限，本版採代表性減免率示範。
- 下一步：由「GH 發布員」單線執行建倉、推送、啟用 Pages、線上煙霧驗收與投遞 `directory-queue`。

## GitHub 發布紀錄（GH 發布員）
- **發布時間**：2026-12-26T23:10:28.777Z
- **GitHub 儲存庫**：https://github.com/peterkuo/es-itp-buy（Public，分支 `main`）
- **Pages 來源**：`main` 根目錄（`/`）
- **正式網址**：https://peterkuo.github.io/es-itp-buy/
- **發布版號**：v001
- **公關佇列**：已透過 `publish-app.mjs es-itp-buy --sync --queue` 投遞至 `webApps` 待合批收錄。

- 2026-12-27 (v002): 依 R105/R154 補齊 `[hidden] { display: none !important; }` / `#toast:not(:popover-open):not(.show)` 防護，`stability-lint` 0 錯誤與 `stability-smoke` 8/8 通過。
