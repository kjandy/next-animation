'use client'; // ← Motionを使うファイルには必須
import Link from 'next/link';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';

export default function PresencePage() {
  // モーダルとトースト、それぞれ「表示するかどうか」を bool の状態で管理する
  const [openModal, setOpenModal] = useState(false);
  const [showToast, setShowToast] = useState(false);

  // 「トーストを出す」ボタンから呼ばれる関数
  function handleSave() {
    setShowToast(true); // まず表示状態にする → AnimatePresence が登場アニメを再生
    // setTimeout: 2000ミリ秒（2秒）後に一度だけ実行する予約をする。
    // showToast を false に戻すと、AnimatePresence が今度は退場アニメ
    // （exit）を再生してから、実際に DOM から取り除いてくれる。
    setTimeout(() => setShowToast(false), 2000);
  }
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
        第7章
      </p>
      <h1>AnimatePresence（モーダル・トースト）</h1>
      <p className="mb-6 text-muted">
        開くときだけでなく、<strong>閉じるとき</strong>もアニメーションする。
        これが Motion を使う一番の理由。
      </p>

      <div className="my-3 flex min-h-[120px] flex-wrap items-center justify-center gap-4 rounded-xl border border-border bg-surface p-7">
        <button
          className="rounded-[10px] bg-accent px-[18px] py-[10px] font-semibold text-ink"
          onClick={() => setOpenModal(true)}
        >
          モーダルを開く
        </button>
        <button
          className="rounded-[10px] border border-border bg-surface-2 px-[18px] py-[10px] text-fg"
          onClick={handleSave}
        >
          トーストを出す
        </button>
      </div>

      {/* ── モーダル ──
          AnimatePresence は「常に描画される外側」に置くのが鉄則。
          条件（openModal &&）は AnimatePresence の "中" に書く。 */}
      <AnimatePresence>
        {/* openModal が true のときだけ、以下の JSX がレンダーされる。
            false になった瞬間に即削除されるのではなく、AnimatePresence が
            exit アニメを再生してから削除してくれる（これが本章の主役）。 */}
        {openModal && (
          <motion.div
            key="backdrop"
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-5 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpenModal(false)} // 背景クリックで閉じる
          >
            <motion.div
              key="modal"
              className="w-full max-w-sm rounded-2xl border border-border bg-surface p-6"
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 300, damping: 26 }}
              // stopPropagation: クリックイベントが親（背景）まで
              // 伝わるのを止める。これが無いと、モーダル本体をクリック
              // しただけで背景の onClick が反応して閉じてしまう。
              onClick={(e) => e.stopPropagation()}
            >
              <h2 className="mb-2 mt-0 text-lg">確認</h2>
              <p className="mb-5 text-muted">
                このモーダルは開くときも閉じるときもアニメーションします。
              </p>
              <div className="flex justify-end gap-2.5">
                <button
                  className="rounded-[10px] border border-border bg-surface-2 px-[18px] py-[10px] text-fg"
                  onClick={() => setOpenModal(false)}
                >
                  閉じる
                </button>
                <button
                  className="rounded-[10px] bg-accent px-[18px] py-[10px] font-semibold text-ink"
                  onClick={() => setOpenModal(false)}
                >
                  OK
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {/* ── トースト ── 下からスライドインし、消えるときは下へ戻る */}
      <AnimatePresence>
        {showToast && (
          <motion.div
            key="toast"
            className="fixed bottom-8 left-1/2 z-[60] rounded-[10px] bg-accent px-5 py-3 font-semibold text-ink"
            initial={{ opacity: 0, y: 40, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: 40, x: '-50%' }}
          >
            保存しました
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
