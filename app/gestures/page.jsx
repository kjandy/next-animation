'use client'; // ← Motionを使うファイルには必須
import Link from 'next/link';
import { motion } from 'motion/react';

export default function GesturesPage() {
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
        第5章
      </p>
      <h1>ジェスチャー: whileHover / whileTap</h1>
      <p className="mb-6 text-muted">
        ボタンには <code>whileHover</code> と <code>whileTap</code> を
        セットで付けると、ネイティブアプリのような手触りになる。
      </p>
      <div className="my-3 flex min-h-[120px] flex-wrap items-center justify-center gap-4 rounded-xl border border-border bg-surface p-7">
        {/* ボタン：乗せると膨らみ、押すとへこむ */}
        <motion.button
          className="rounded-[10px] bg-accent px-[18px] py-[10px] font-semibold text-ink"
          whileHover={{ scale: 1.1 }} //マウスが乗っている時だけ1.1倍に拡大する
          whileTap={{ scale: 0.8 }} //クリック(タップ)している間だけ0.8倍に縮小
        >
          乗せて / 押してみて
        </motion.button>
        {/* カード：ホバーで少し浮き上がる */}
        <motion.div
          whileHover={{ y: -12 }} // ホバー中だけ12px上に移動
          // type: "spring"はバネの物理シミュレーション
          // stiffness: バネの硬さ（大きいほど速く動く）
          // damping： 減衰（大きいほど揺れがすぐ収まる）
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          className="w-full max-w-[220px] rounded-[10px] border border-border bg-surface-2 px-4 py-3 text-center"
        >
          ホバーで浮くカード
        </motion.div>
      </div>
    </main>
  );
}
