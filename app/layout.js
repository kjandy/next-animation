import './globals.css';

// これはサーバーコンポーネント（"use client" が無い）。
// ヘッダーやメタ情報など、ページ遷移しても保持したいものを置く。
export const metadata = {
  title: 'Motion 入門 | Next.js サンプル',
  description:
    'Motion（旧 Framer Motion）で学ぶ UI マイクロアニメーションと画面遷移',
};

export default function RootLayout({ children }) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
