> **このサイトは 2026-11-29 に教材ポータルへ移しました。** 新しい場所は https://tkrsys-contents.vercel.app/laws （リポジトリは tkrsys/tkrsys-contents の `app/laws/`）。
> ここは旧URLを転送するためだけに残しています（`next.config.mjs` の redirects）。条文を直すときは移設先を直してください。

# tkrsys 法令ガイド (tkrsys-laws)

民法・行政法・社会保険法（健康保険法）の重要条文を 1 つに統合した条文解説ポータル。

旧 3 アプリ（`minpo-guide` / `gyoseiho-guide` / `kenkou-hoken-guide`）を統合したものです。

## 収録範囲

| 法域 | 収録 | 条文数 | 対象試験 |
|---|---|---|---|
| 📚 民法 | 6 分野 | 226 条 | 行政書士 |
| 🏛️ 行政法 | 4 法 | 201 条 | 行政書士 |
| 🏥 社会保険法 | 1 法（健康保険法） | 125 条 | 社会保険労務士 |
| | **合計 11 法令** | **552 条** | |

## 解説構成

各条文に 4 段の情報を付与しています。

- 📋 **条文** — e-Gov 法令検索・API への直リンク付き
- 📘 **実務・試験向け解説** — 要件効果・改正点・判例
- 🌱 **初学者向け解説** — 平易な言葉で具体例つき
- 🎯 **試験対策ポイント** — 頻出論点・引っかけ・条文比較

重要度バッジ：🔴 重要 / 🟡 頻出 / 🟢 基本

## ルーティング

| パス | 内容 | 旧アプリ |
|---|---|---|
| `/` | 法域一覧（トップ） | — |
| `/minpo` | 民法ポータル | minpo-guide |
| `/minpo/sousoku` | 総則 | 〃 |
| `/minpo/bukken` | 物権 | 〃 |
| `/minpo/saiken-souron` | 債権総論 | 〃 |
| `/minpo/saiken-kakuron` | 債権各論 | 〃 |
| `/minpo/shinzoku` | 親族 | 〃 |
| `/minpo/sozoku` | 相続 | 〃 |
| `/gyoseiho` | 行政法ポータル | gyoseiho-guide |
| `/gyoseiho/tetsuduki` | 行政手続法 | 〃 |
| `/gyoseiho/fufuku` | 行政不服審査法 | 〃 |
| `/gyoseiho/soshou` | 行政事件訴訟法 | 〃 |
| `/gyoseiho/baishou` | 国家賠償法・損失補償 | 〃 |
| `/shakai-hoken` | 社会保険法ポータル | kenkou-hoken-guide |
| `/shakai-hoken/kenkou-hoken` | 健康保険法 | 〃 |

法域を増やすときは `lib/laws.js` の `CATEGORIES` に 1 件足し、`data/{法域}/{法令}.js` を置いて
`app/{法域}/{法令}/page.jsx` を作れば完了します。

## e-Gov 法令 ID

| 法令 | 法令 ID |
|---|---|
| 民法 | `129AC0000000089` |
| 行政手続法 | `405AC0000000088` |
| 行政不服審査法 | `426AC0000000068` |
| 行政事件訴訟法 | `337AC0000000139` |
| 国家賠償法 | `322AC0000000125` |
| 健康保険法 | `211AC0000000070` |

## 技術スタック

- **フレームワーク**: Next.js 14（App Router）
- **言語**: JavaScript
- **スタイリング**: Tailwind CSS + カスタム CSS（CSS 変数による `data-theme` 切替）
- **デプロイ**: Vercel

## 開発

```bash
npm install
npm run dev    # 開発サーバー起動 → http://localhost:3005
npm run build  # 本番ビルド
npm run start  # 本番サーバー起動
```

## ディレクトリ構成

```
tkrsys-laws/
├── app/
│   ├── layout.jsx                      # ルートレイアウト
│   ├── globals.css                     # グローバル CSS（テーマカラー）
│   ├── page.jsx                        # トップ（法域一覧）
│   ├── minpo/page.jsx                  # 民法ポータル
│   ├── minpo/{6 分野}/page.jsx
│   ├── gyoseiho/page.jsx               # 行政法ポータル
│   ├── gyoseiho/{4 法}/page.jsx
│   ├── shakai-hoken/page.jsx           # 社会保険法ポータル
│   └── shakai-hoken/kenkou-hoken/page.jsx
├── components/
│   ├── LawGuideViewer.jsx              # 条文ビューア（タブ・検索・展開）
│   ├── LawSectionHeader.jsx            # 法令ページ上部ヘッダー
│   ├── CategoryCard.jsx                # トップの法域カード
│   ├── PortalCard.jsx                  # 法域ポータルの法令カード
│   └── SiteFooter.jsx                  # 共通フッター
├── data/
│   ├── minpo/{6 分野}.js
│   ├── gyoseiho/{4 法}.js
│   └── shakai-hoken/kenkou-hoken.js
└── lib/
    ├── egov.js                         # e-Gov URL 生成
    └── laws.js                         # 法域・法令メタ情報（CATEGORIES）
```

## データ形式

条文データは `data/{法域}/{法令}.js` の `FLOW_SECTIONS` 定数として保持します。

```js
export const FLOW_SECTIONS = [
  {
    id: '章 ID',
    title: '章タイトル',
    desc: '章の説明',
    groups: [
      {
        title: 'グループ見出し',
        articles: [
          {
            num: '条番号',
            title: '条見出し',
            importance: 'important' | 'frequent' | 'basic',
            text: '条文本文',
            practical: '実務・試験向け解説',
            beginner: '初学者向け解説',
            exam: '試験対策ポイント（任意）',
          },
        ],
      },
    ],
  },
];
```

## 反映している改正（民法）

- 2017 年改正（債権法改正・2020 年 4 月施行）
- 2018 年改正（相続法改正・2019 年 7 月以降順次施行）
- 2021 年改正（所有者不明土地関連・2023 年 4 月施行）
- 2022 年改正（成年年齢引下げ・嫡出推定・2024 年 4 月施行）

## 注意事項

本ガイドは学習・実務の参考情報です。条文の正確な内容は
[e-Gov 法令検索](https://laws.e-gov.go.jp/) でご確認ください。

## ライセンス

Copyright © 2026 tkrsys All rights reserved.
