'use client';

import { useRef } from 'react';
import Link from 'next/link';
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'motion/react';

// ─────────────────────────────────────────────
// パララックス（scroll-linked animation）詳細編
//
// /scroll ページの Parallax コンポーネントを、初学者向けに
// 「4つの手順」に分解して、コメントを厚くしたのがこのページ。
//
// パララックスとは？（視差効果）
//   スクロールする速さと、要素が動く速さをズラすことで
//   「奥行き」や「連動して動いている感」を出す表現のこと。
//   Motion では、スクロール量をそのまま数値として受け取り、
//   その数値を好きな値に変換して要素に適用することで作る。
//
//   手順はいつも同じ4つ:
//     ① ref で「基準にする要素」を用意する
//     ② useScroll でスクロール量を 0〜1 の数値として受け取る
//     ③ useTransform でその数値を「動かしたい値の範囲」に変換する
//     ④ style で、変換した値を要素に適用する
// ─────────────────────────────────────────────

// ① 縦方向パララックス：スクロールに合わせて上へ移動
function VerticalParallax() {
  // 手順① ref: この <div> の実体（DOM要素）を直接参照するための箱。
  // 「どの要素を基準にスクロール量を測るか」を useScroll に教えるために使う。
  const ref = useRef(null);

  // アクセシビリティ対応: OS の「視差効果を減らす」設定が ON なら
  // 動きの幅を 0 にして、実質アニメーションを止める。
  const shouldReduce = useReducedMotion();

  // 手順② useScroll: スクロール位置を 0〜1 の進捗値として教えてくれるフック。
  //   target … 進捗の基準にする要素（ref で指定）
  //   offset … 「target のどの位置」が「画面のどの位置」に来たときを
  //            0 とし、どこを 1 とするかを指定する。
  //            "start end" = target の上端が画面の下端に来た時点で 0
  //            "end start" = target の下端が画面の上端に来た時点で 1
  //            → 要素が画面に入り始めてから完全に抜けきるまでが 0→1
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  // 手順③ useTransform: ある値の範囲を、別の値の範囲に変換するフック。
  // scrollYProgress が 0→1 と変化するのに合わせて、
  // y の値を 80→-80（reduce motion なら 0→0）へ滑らかに変換する。
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduce ? [0, 0] : [80, -80]
  );

  return (
    <div
      ref={ref}
      className="relative flex h-60 items-center justify-center overflow-hidden rounded-xl border border-border bg-surface"
    >
      {/* 手順④ style={{ y }}: motion の props ではなく、通常の CSS の
          transform: translateY() に相当する値として y を直接渡す。
          useTransform が返す y は「今の値を常に追跡する特別な値
          （MotionValue）」なので、スクロールするたびに自動で
          再描画され、なめらかに動く。 */}
      <motion.div
        className="flex h-[110px] w-[110px] items-center justify-center rounded-xl bg-gradient-to-br from-accent to-accent-strong text-center text-sm font-bold text-ink"
        style={{ y }}
      >
        縦に移動
      </motion.div>
    </div>
  );
}

// ② 横方向パララックス：x を動かすだけで横スクロール風の演出になる
function HorizontalParallax() {
  const ref = useRef(null);
  const shouldReduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  // 手順③: 今回は x（横方向）に変換する。中身の考え方は縦と全く同じ。
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduce ? [0, 0] : [-100, 100]
  );

  return (
    <div
      ref={ref}
      className="relative flex h-60 items-center justify-center overflow-hidden rounded-xl border border-border bg-surface"
    >
      <motion.div
        className="flex h-[110px] w-[110px] items-center justify-center rounded-xl bg-gradient-to-br from-accent to-accent-strong text-center text-sm font-bold text-ink"
        style={{ x }}
      >
        横に移動
      </motion.div>
    </div>
  );
}

// ③ 拡大 + フェード：数値の変換先を [0,1] や [0.5,1.5] などにすれば
//    scale や opacity にも同じ手順がそのまま使える
function ScaleFadeParallax() {
  const ref = useRef(null);
  const shouldReduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  // 0 → 0.5 → 1 の3点を指定すると、「入るときは小さい/薄い →
  // 中央で最大 → 出るときは小さい/薄い」という山型の変化になる。
  const scale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    shouldReduce ? [1, 1, 1] : [0.7, 1, 0.7]
  );
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.3, 1, 0.3]);

  return (
    <div
      ref={ref}
      className="relative flex h-60 items-center justify-center overflow-hidden rounded-xl border border-border bg-surface"
    >
      <motion.div
        className="flex h-[110px] w-[110px] items-center justify-center rounded-xl bg-gradient-to-br from-accent to-accent-strong text-center text-sm font-bold text-ink"
        style={{ scale, opacity }}
      >
        拡大+フェード
      </motion.div>
    </div>
  );
}

export default function ParallaxPage() {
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
        パララックス詳細編
      </p>
      <h1>パララックス（scroll-linked animation）</h1>
      <p className="mb-6 text-muted">
        下にスクロールして、3つの見本を確認してください。 いずれも「ref →
        useScroll → useTransform → style」という 同じ4手順で作られています。
      </p>

      <h2>手順のおさらい</h2>
      <div className="mb-6 rounded-xl border border-border bg-surface p-5">
        <ol className="m-0 grid gap-2 pl-5">
          <li>
            <strong>① ref</strong> を要素に付けて、<code>useScroll</code>{' '}
            に「どの要素を基準にするか」を教える。
          </li>
          <li>
            <strong>② useScroll</strong> で、その要素が画面に出入りする 進捗を{' '}
            <code>0〜1</code> の数値（<code>scrollYProgress</code>）
            として受け取る。
          </li>
          <li>
            <strong>③ useTransform</strong> で、<code>0〜1</code> を
            好きな値の範囲（座標・拡大率・透明度など）に変換する。
          </li>
          <li>
            <strong>④ style</strong> に変換後の値を渡す。値は MotionValue
            という特殊な値で、React の再レンダーを介さず 直接 DOM
            を書き換えるので、なめらかに動く。
          </li>
        </ol>
      </div>

      <h2>① 縦方向</h2>
      <p className="mt-1 text-[13px] text-muted">
        y の値を変換して、上下にスライドさせる。もっとも基本的な形。
      </p>
      <div className="mb-6">
        <VerticalParallax />
      </div>

      <h2>② 横方向</h2>
      <p className="mt-1 text-[13px] text-muted">
        変換先の props を x に変えるだけで、横方向の動きになる。
      </p>
      <div className="mb-6">
        <HorizontalParallax />
      </div>

      <h2>③ 拡大 + フェード</h2>
      <p className="mt-1 text-[13px] text-muted">
        入力の区切りを3点（0 / 0.5 / 1）にすると、 「小さく現れて → 中央で最大 →
        小さく消える」山型の変化になる。
      </p>
      <div className="mb-6">
        <ScaleFadeParallax />
      </div>

      <h2>ポイント</h2>
      <div className="rounded-xl border border-border bg-surface p-5">
        <p className="m-0">
          <code>useScroll</code> が返す進捗値（0〜1）は共通の「素材」で、
          <code>useTransform</code>{' '}
          でその素材を何に変換するか（位置・拡大率・透明度…）を選ぶだけ。
          この2つの組み合わせを覚えれば、パララックス表現は自由に応用できる。
        </p>
      </div>

      {/* スクロール量を確保するための余白 */}
      <div className="h-[40vh]" />
    </main>
  );
}
