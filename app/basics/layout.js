// これはサーバーコンポーネント（"use client" が無い）。
// ヘッダーやメタ情報など、ページ遷移しても保持したいものを置く。
export const metadata = {
  title: 'Basics | Motion 入門 | Next.js サンプル',
  description:
    'Basics | Motion（旧 Framer Motion）で学ぶ UI マイクロアニメーションと画面遷移',
};

export default function BasicsLayout({ children }) {
  return children;
}
