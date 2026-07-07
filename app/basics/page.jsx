'use client'; // ← Motionを使うファイルには必須
import Link from 'next/link';
import { motion } from 'motion/react';
import { useState } from 'react';

export default function BasicsPage() {
  const [playKey, setPlayKey] = useState(0);
  return (
    <main className="mx-auto max-w-2xl px-5 pb-20 pt-8">
      <div className="mb-2 flex items-center gap-3">
        <Link
          href="/"
          className="text-sm text-muted transition-colors hover:text-accent"
        >
          ← 一覧に戻る
        </Link>
      </div>
      <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-accent">
        第4章
      </p>
      <h1>基本: initial / animate / transition</h1>
      <p className="mb-6 text-muted">
        HTML タグの前に <code>motion.</code> を付け、3 つの props を書くだけ。
      </p>
      <div className="my-3 flex min-h-[120px] flex-wrap items-center justify-center gap-4 rounded-xl border border-border bg-surface p-7">
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }} //初期値：透明、20px下、少し小さい
          animate={{ opacity: 1, y: 0, scale: 1 }} // 不透明、定位置、原寸
          transition={{ duration: 0.4, ease: 'easeOut' }}
          key={playKey} // keyの値が変わると再マウント　→　アニメーションが再生される
          className="flex h-[120px] w-[120px] items-center justify-center rounded-xl bg-gradient-to-br from-accent to-accent-strong font-bold text-ink"
        >
          Hello Motion!
        </motion.div>
      </div>
      <button
        className="rounded-[10px] bg-accent px-[18px] py-[10px] font-semibold text-ink"
        onClick={() => setPlayKey((k) => k + 1)}
      >
        もう一度再生
      </button>
    </main>
  );
}
