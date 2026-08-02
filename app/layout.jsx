import './globals.css';

export const metadata = {
  title: 'tkrsys 法令ガイド | 民法・行政法・社会保険法 統合ポータル',
  description:
    '民法（6 分野 226 条）・行政法（4 法 201 条）・健康保険法（11 章 125 条）の重要条文を、条文／実務解説／初学者向け解説／試験対策ポイントの 4 段で読める統合ポータル。e-Gov 法令検索連携。',
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
