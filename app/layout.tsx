import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: '熊大家庭教師サークル | 現役熊大生による安心・信頼の家庭教師',
  description: '熊本大学の現役学生が教える家庭教師サービス。効率的な勉強法サポート、親しみやすい授業、格安の料金設定。小学生から高校生まで対応。無料相談受付中。',
  keywords: '家庭教師, 熊本, 熊本大学, 熊大, 個別指導, 小学生, 中学生, 高校生, 受験, 勉強',
  openGraph: {
    title: '熊大家庭教師サークル | 現役熊大生による安心・信頼の家庭教師',
    description: '熊本大学の現役学生が教える家庭教師サービス。効率的な勉強法サポート、親しみやすい授業、格安の料金設定。',
    locale: 'ja_JP',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: '熊大家庭教師サークル',
    description: '現役熊大生による安心・信頼の家庭教師サービス',
  },
  robots: {
    index: true,
    follow: true,
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#2D5A27" />
      </head>
      <body>{children}</body>
    </html>
  )
}

