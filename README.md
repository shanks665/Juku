# 熊大家庭教師サークル - Webサイト

熊本大学の現役学生による家庭教師サービス「熊大家庭教師サークル」の公式Webサイトです。

## 🚀 技術スタック

- **フレームワーク**: Next.js 14 (App Router)
- **言語**: TypeScript
- **スタイリング**: CSS Modules
- **アニメーション**: Framer Motion
- **アイコン**: Lucide React
- **デプロイ**: Vercel

## 📁 プロジェクト構成

```
/
├── app/
│   ├── globals.css      # グローバルスタイル
│   ├── layout.tsx       # ルートレイアウト
│   └── page.tsx         # メインページ
├── components/
│   ├── Header.tsx       # ヘッダー
│   ├── Hero.tsx         # ヒーローセクション
│   ├── Features.tsx     # 特徴セクション
│   ├── Pricing.tsx      # 料金プラン
│   ├── Flow.tsx         # ご利用の流れ
│   ├── FAQ.tsx          # よくある質問
│   ├── Contact.tsx      # お問い合わせ
│   └── Footer.tsx       # フッター
└── public/              # 静的ファイル
```

## 🛠️ 開発環境のセットアップ

### 必要な環境
- Node.js 18.x 以上
- npm または yarn

### インストール

```bash
# 依存パッケージのインストール
npm install
```

### 開発サーバーの起動

```bash
npm run dev
```

ブラウザで http://localhost:3000 にアクセスしてください。

### ビルド

```bash
npm run build
```

### プロダクションモードでの起動

```bash
npm start
```

## 🌐 Vercel へのデプロイ

1. [Vercel](https://vercel.com) にサインアップ/ログイン
2. 「New Project」をクリック
3. GitHubリポジトリをインポート
4. デプロイ設定はデフォルトのままでOK
5. 「Deploy」をクリック

### 手動デプロイ（Vercel CLI）

```bash
# Vercel CLI のインストール
npm install -g vercel

# デプロイ
vercel
```

## 📞 お問い合わせ情報

- **LINE**: https://lin.ee/3fVTz0w
- **Instagram**: [@kumamoto.katekyoshi](https://www.instagram.com/kumamoto.katekyoshi)
- **電話**: 080-7989-7183

## 📄 ライセンス

© 2024 熊大家庭教師サークル. All rights reserved.

