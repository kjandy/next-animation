'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';

// ─────────────────────────────────────────────
// 第7章 発展デモ: 動的リストの退場アニメ（問題 → 解決）
//
// 「常にマウントしてクラスだけ切り替える」方式は、要素の数が変わる
// リスト（通知・トーストなど）には使えない。このページでは、その
// 問題を実際に再現し（❌）、AnimatePresence で解決したもの（✅）を
// 並べて比較する。
// ─────────────────────────────────────────────

// モジュールの一番外側（コンポーネント関数の外）にある変数。
// 通知を追加するたびに +1 して、重複しない id を発行するための
// 単純なカウンター。（本来はサーバー側で発行することが多いが、
// ここではデモなのでこれで十分）
let nextId = 1;

// ❌ 問題のケース: 素の CSS transition
// <li> には transition-opacity を付けているが、✕ を押すと配列から
// 即座に取り除かれ、React が同じタイミングで DOM も破棄してしまう。
// トランジションが再生される「間」が無いため、一瞬で消える。
function BrokenList() {
  // items: 通知オブジェクトの配列。初期状態は空配列 []
  const [items, setItems] = useState([]);

  function add() {
    // prev は「更新前の最新の items」。スプレッド構文 ...prev で
    // 既存の要素をすべてコピーし、その末尾に新しい通知を1件追加した
    // 新しい配列を作って置き換える（items を直接書き換えない）。
    setItems((prev) => [
      ...prev,
      { id: nextId++, text: `通知 #${nextId - 1}` },
    ]);
  }
  function remove(id) {
    // filter: 条件（id が一致しない）を満たす要素だけを残した
    // 新しい配列を作る。＝指定した id の通知だけを取り除く。
    setItems((prev) => prev.filter((item) => item.id !== id)); // ← 即削除
  }

  return (
    <div>
      <button
        className="rounded-[10px] border border-border bg-surface-2 px-[18px] py-[10px] text-fg"
        onClick={add}
      >
        通知を追加
      </button>
      <ul className="mt-4 grid gap-2">
        {items.map((item) => (
          <li
            key={item.id}
            // transition は定義されているが、DOM が即削除されるため意味を持たない
            className="flex items-center justify-between rounded-[10px] border border-border bg-surface-2 px-4 py-3 opacity-100 transition-opacity duration-300"
          >
            {item.text}
            <button
              className="text-muted hover:text-danger"
              onClick={() => remove(item.id)}
              aria-label="削除"
            >
              ✕
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ✅ 解決: AnimatePresence
// JSX の書き方は ❌ とほぼ同じ（items.map するだけ）。
// AnimatePresence が「消えた要素」を検知し、exit を再生してから
// 本当にアンマウントしてくれる。
function FixedList() {
  const [items, setItems] = useState([]);

  function add() {
    setItems((prev) => [
      ...prev,
      { id: nextId++, text: `通知 #${nextId - 1}` },
    ]);
  }
  function remove(id) {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }

  return (
    <div>
      <button
        className="rounded-[10px] bg-accent px-[18px] py-[10px] font-semibold text-ink"
        onClick={add}
      >
        通知を追加
      </button>
      <ul className="mt-4 grid gap-2">
        {/* mode="popLayout" … 退場中の要素をレイアウトから浮かせ、
            残りの項目がその場ですぐ詰め直せるようにする */}
        <AnimatePresence mode="popLayout">
          {/* items 配列を1件ずつ <motion.li> に変換。削除された通知は
              items から消えるが、AnimatePresence がそれを検知し、
              exit アニメが終わるまで裏でこの <motion.li> を保持し続ける。 */}
          {items.map((item) => (
            <motion.li
              key={item.id}
              layout // 残った項目が隙間を埋めるようにスライドする
              initial={{ opacity: 0, y: -12, scale: 0.95 }} // 追加時: 上から・少し小さく
              animate={{ opacity: 1, y: 0, scale: 1 }} // 通常表示の状態
              exit={{ opacity: 0, x: 80, scale: 0.9 }} // 削除時: 右へ飛びながら消える
              transition={{ duration: 0.25 }}
              className="flex items-center justify-between rounded-[10px] border border-border bg-surface-2 px-4 py-3"
            >
              {item.text}
              <button
                className="text-muted hover:text-danger"
                onClick={() => remove(item.id)}
                aria-label="削除"
              >
                ✕
              </button>
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}

export default function DynamicListPage() {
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
        第8章 発展
      </p>
      <h1>動的リストの退場アニメ（問題 → 解決）</h1>
      <p className="mb-6 text-muted">
        「通知を追加」してから ✕ で削除してみてください。同じ見た目を
        目指しても、React では動かないケースがあります。
      </p>

      <h2>❌ 問題: CSS transition だけでは動かない</h2>
      <p className="mt-1 text-[13px] text-muted">
        <code>transition-opacity</code>{' '}
        を付けているのに、削除すると一瞬で消える。
      </p>
      <div className="my-3 rounded-xl border border-border bg-surface p-6">
        <BrokenList />
      </div>

      <h2>✅ 解決: AnimatePresence</h2>
      <p className="mt-1 text-[13px] text-muted">
        JSX の書き方はほぼ同じ。exit がちゃんと再生され、残りの項目も詰め直る。
      </p>
      <div className="my-3 rounded-xl border border-border bg-surface p-6">
        <FixedList />
      </div>

      <h2>何が違うのか</h2>
      <div className="rounded-xl border border-border bg-surface p-5">
        <p className="mb-2">
          ❌ 側は <code>items.filter()</code> で配列から即削除しているため、
          React は同じタイミングで DOM も破棄する。CSS の transition を
          再生する「間」が無い。
        </p>
        <p className="m-0 text-[13px] text-muted">
          ✅ 側は同じ配列操作をしているが、<code>AnimatePresence</code> が
          「消えた要素」をアニメが終わるまで裏で保持し続けてくれる。
        </p>
      </div>
    </main>
  );
}
