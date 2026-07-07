'use client';

import Link from 'next/link';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { useRef } from 'react';

const smallBubbleImage = "url('/bubbles/bubble_s.png')";
const largeBubbleImage = "url('/bubbles/bubble_l.png')";

export default function UnderwaterParallax() {
  //このセクションを基準にスクロール進捗を測る
  const sectionRef = useRef(null);
  const shouldReduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });
  // 手順③: 小さい泡はゆっくり、大きい泡は大きく（速く）動かす。
  // これだけで「大きい泡ほど手前にある」ような奥行きが生まれる。
  // -1500px / -2000px は、それぞれの画像自体の高さ(1500px/2000px)と
  // ちょうど同じ値。画像の高さぶんだけ動かすと、background-repeat の
  // おかげで開始位置と終了位置の見た目が一致し、動きが継ぎ目なく
  // 見える（参考データの元の数値と同じ）。
  const smallY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduce ? ['0px', '0px'] : ['0px', '-1500px']
  );
  const largeY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduce ? ['0px', '0px'] : ['0px', '-2000px']
  );
  return (
    <>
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
          番外編2
        </p>
        <h1>泡パララックス（シンプル版）</h1>
      </main>
      <div
        ref={sectionRef}
        className="relative h-[300vh] overflow-hidden bg-gradient-to-b from-sky-400 to-blue-900"
      >
        {/* 手順①：小さい泡の層。background-repeat（既定値）が縦横にタイル状に繰り返してくれるので、隙間はなし */}
        <motion.div
          className="absolute inset-0"
          style={{
            backgroundImage: smallBubbleImage,
            backgroundPositionX: 'center',
            backgroundPositionY: smallY,
          }}
        ></motion.div>
        {/* 手順②：大きい泡の層。同じ仕組み。動く量だけ大きくしてあります。 */}
        <motion.div
          className="absolute inset-0"
          style={{
            backgroundImage: largeBubbleImage,
            backgroundPositionX: 'center',
            backgroundPositionY: largeY,
          }}
        ></motion.div>
      </div>
    </>
  );
}
