# 選挙判断ツール 設計ドキュメント

## 概要

- **目的**: 有権者がフラットな判断材料を得られるポータルサイト
- **選挙日**: 2026年2月8日
- **技術**: HTML/CSS/JavaScript + GitHub Pages

---

## 画面構成

### 1. トップページ (index.html)
- 郵便番号入力 → 選挙ドットコムへリダイレクト
- クイックリンク（裏金/政策/ボートマッチ）
- 投票日カウントダウン

### 2. 裏金議員リスト (uragane.html)
- フィルター機能（派閥/金額/2024年結果）
- カード形式で議員表示
- 出典明記

### 3. 政策リンク集 (policy.html)
- 外部サービスへのナビゲーション
- カテゴリ別整理

---

## ファイル構成

```
election-tool/
├── index.html
├── uragane.html
├── policy.html
├── css/style.css
├── js/main.js
├── js/search.js
├── js/uragane.js
├── data/uragane.json
├── data/sources.json
└── README.md
```

---

## 開発順序

1. CSS基盤作成
2. index.html（トップ）
3. uragane.html + uragane.js
4. policy.html
5. 裏金データ完全版入力
6. デプロイ

---

*設計日: 2026/01/30*
