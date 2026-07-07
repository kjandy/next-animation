'use client'; // ← Motionを使うファイルには必須
import Link from 'next/link';
import { motion } from 'motion/react';
import { useState } from 'react';

export default function VariantsPage() {
  const [playKey, setPlayKey] = useState(0);
  // 親のリスト: 子を 0.12 秒ずつずらして表示する
  //
  // variants は「状態名 → スタイル」の対応表（オブジェクト）。
  // motion 要素に initial="hidden" / animate="visible" のように
  // "文字列" で状態名を渡すと、この対応表から実際のスタイルが引かれる。
  // hidden は特にスタイル変化がないので空オブジェクトでよい。
  const listVariants = {
    hidden: {},
    visible: {
      // staggerChildren: 子要素（li）のアニメ開始を 0.12 秒ずつずらす。
      // これは「親」の variants にだけ書く（子には書かない）。
      transition: { staggerChildren: 0.12 },
    },
  };

  // 子の項目: 左から入ってくる（initial/animate は書かず、名前を親から継承）
  const itemVariants = {
    hidden: { opacity: 0, x: -24 }, // 透明・24px左にずれた状態
    visible: { opacity: 1, x: 0 }, // 不透明・定位置
  };

  // 表示する項目のテキストだけを配列にまとめておく（中身とデザインを分離）
  const items = ['データを取得', '一覧を表示', '並び替え', '完了'];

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
        第6章
      </p>
      <h1>variants と stagger</h1>
      <p className="mb-6 text-muted">
        親 <code>ul</code> が <code>visible</code> になると、 子 <code>li</code>{' '}
        が上から順にパラパラと現れる。
      </p>

      <div className="my-3 flex min-h-[120px] items-stretch justify-center rounded-xl border border-border bg-surface p-7">
        <motion.ul
          key={playKey} // 「もう一度再生」ボタンで再マウントさせるための key
          variants={listVariants}
          initial="hidden" // 最初は listVariants.hidden の状態
          animate="visible" // listVariants.visible へアニメーション
          className="m-0 grid w-full list-none gap-2.5 p-0"
        >
          {/* items 配列の文字列を1つずつ <motion.li> に変換 */}
          {items.map((label) => (
            // 子は variants を渡すだけ。initial/animate は書かなくても、
            // 親の "hidden" → "visible" という状態名がそのまま子にも
            // 伝わり、itemVariants.hidden → itemVariants.visible として
            // 解釈される（＝ variants の「継承」）。
            <motion.li
              key={label}
              variants={itemVariants}
              className="w-full max-w-[320px] rounded-[10px] border border-border bg-surface-2 px-4 py-3"
            >
              {label}
            </motion.li>
          ))}
        </motion.ul>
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
