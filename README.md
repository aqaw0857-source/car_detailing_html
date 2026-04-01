# 極致工藝 - 汽車美容與賣場工作經歷展示網站

一個使用 **HTML5 + Bootstrap 5 + jQuery** 打造的科技金屬感專業網站，展示汽車美容與賣場管理工作經歷。

## 🎨 設計特色

- **科技金屬感設計**：深色背景搭配鮮豔的霓虹青藍色強調
- **響應式設計**：完全適配桌面、平板與手機設備
- **平滑動畫**：使用 CSS 動畫與 jQuery 實現流暢的互動效果
- **玻璃態卡片**：現代化的毛玻璃效果設計元素
- **無框架**：純 HTML、CSS 與 JavaScript，無需編譯或構建工具

## 📁 專案結構

```
car_detailing_html/
├── index.html          # 首頁
├── about.html          # 關於我頁面
├── contact.html        # 聯絡我頁面
├── css/
│   └── style.css       # 主要樣式表（包含科技金屬感設計）
├── js/
│   └── main.js         # jQuery 互動腳本
└── README.md           # 本文件
```

## 🚀 快速開始

### 方式 1：直接打開 HTML 文件
```bash
# 使用瀏覽器打開
open index.html
```

### 方式 2：使用本地伺服器
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000

# Node.js (需要安裝 http-server)
npx http-server

# 然後訪問 http://localhost:8000
```

## 📄 頁面說明

### 首頁 (index.html)
- 英雄區段（Hero Section）展示主要服務
- 服務卡片展示三大核心服務
- 工作亮點統計
- 行動呼籲（CTA）區塊

### 關於我 (about.html)
- 專業背景介紹
- 工作經歷時間軸（2016-至今）
- 專業技能分類展示
- 主要成就與里程碑

### 聯絡我 (contact.html)
- 聯絡資訊卡片
- 完整的聯絡表單（支援驗證）
- 檔案上傳功能
- 常見問題（FAQ）區塊

## 🎯 功能特性

### 表單驗證
- 姓名、電子郵件、電話號碼驗證
- 實時錯誤提示
- 成功提交反饋

### 互動效果
- 平滑滾動導航
- 主動導航連結高亮
- 滾動動畫效果
- 返回頂部按鈕
- 響應式菜單

### 設計系統
- CSS 變數系統（:root）
- 統一的色彩方案
- 一致的間距與排版
- 可重用的組件類

## 🎨 色彩系統

| 名稱 | 值 | 用途 |
|------|-----|------|
| 主深色 | #0a0e27 | 背景色 |
| 主深黑 | #050810 | 深層背景 |
| 強調青藍 | #00d9ff | 主要強調色 |
| 強調藍 | #0099ff | 次要強調色 |
| 淺色文字 | #e8eef5 | 主要文字 |
| 淡色文字 | #a0aec0 | 次要文字 |

## 📱 響應式斷點

- **桌面**：> 1200px
- **平板**：768px - 1200px
- **手機**：< 768px

## 🔧 自訂與擴展

### 修改顏色
編輯 `css/style.css` 中的 CSS 變數：
```css
:root {
  --accent-cyan: #00d9ff;  /* 修改強調色 */
  --primary-dark: #0a0e27; /* 修改背景色 */
}
```

### 添加新頁面
1. 複製現有 HTML 文件
2. 修改內容與頁面 ID
3. 在導航中添加連結

### 修改字體
編輯 `index.html` 中的 Google Fonts 連結，或在 `css/style.css` 中修改字體族。

## 📦 依賴項

- **Bootstrap 5.3.0**：CSS 框架（通過 CDN）
- **jQuery 3.6.0**：JavaScript 庫（通過 CDN）
- **Google Fonts**：Syne 與 Inter 字體（通過 CDN）

所有依賴均通過 CDN 加載，無需本地安裝。

## ✅ 瀏覽器支援

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- 移動瀏覽器（iOS Safari, Chrome Mobile）

## 📝 內容更新

### 更新聯絡資訊
編輯所有 HTML 文件中的：
```html
📞 +886 9XX-XXX-XXX
📧 contact@example.com
📍 台灣
```

### 更新工作經歷
編輯 `about.html` 中的時間軸區塊

### 更新服務描述
編輯 `index.html` 中的服務卡片內容

## 🚀 部署

### 部署到 Manus 平台
1. 將所有文件上傳到 Manus 項目
2. 設置 index.html 為首頁
3. 配置自定義域名（可選）

### 部署到其他平台
- **GitHub Pages**：推送到 gh-pages 分支
- **Netlify**：連接 GitHub 倉庫
- **Vercel**：導入項目
- **傳統主機**：通過 FTP 上傳文件

## 📄 許可證

此項目為個人作品展示網站，版權所有。

## 📞 聯絡方式

- 電話：+886 9XX-XXX-XXX
- 電子郵件：contact@example.com
- 位置：台灣

---

**最後更新**：2026 年 4 月 1 日
