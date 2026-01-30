# 選挙判断ツール 2026

2026年2月8日 第51回衆議院議員総選挙に向けた、有権者向け判断材料提供サイト

## 機能

1. **郵便番号から候補者検索** - 自分の選挙区の立候補者を確認
2. **裏金議員リスト** - 政治資金パーティー問題に関わった議員一覧
3. **政策比較リンク集** - 外部サービスへのナビゲーション

## 技術スタック

- HTML5 / CSS3 / Vanilla JavaScript
- ホスティング: GitHub Pages
- データ: JSON形式

## ディレクトリ構造

```
election-tool/
├── index.html          # トップページ（郵便番号検索）
├── uragane.html        # 裏金議員リスト
├── policy.html         # 政策比較リンク集
├── css/
│   └── style.css       # スタイルシート
├── js/
│   ├── main.js         # 共通スクリプト
│   ├── search.js       # 郵便番号検索ロジック
│   └── uragane.js      # 裏金リスト表示ロジック
├── data/
│   ├── uragane.json    # 裏金議員データ
│   ├── districts.json  # 選挙区データ（簡易版）
│   └── sources.json    # 出典情報
└── README.md
```

## データ形式

### uragane.json
```json
{
  "lastUpdated": "2026-01-30",
  "source": "情報公開クリアリングハウス、時事ドットコム",
  "members": [
    {
      "name": "萩生田光一",
      "kana": "はぎうだこういち",
      "party": "自民党",
      "faction": "旧安倍派",
      "district": "東京24区",
      "amount": 27280000,
      "status2024": "当選",
      "status2026": "立候補",
      "canHireiRecovery": true,
      "newsUrl": "https://..."
    }
  ]
}
```

## デプロイ

```bash
# GitHub Pagesを有効化
# Settings > Pages > Source: Deploy from a branch > main / root
```

## 法的注意事項

- 情報は報道機関の記事を引用
- 「〇〇と報道された」形式で記載
- 名誉毀損にならないよう事実のみ記載

## ライセンス

MIT License

---

*2026年2月8日投開票*
