'use client';
import { useRef } from 'react';
import Link from 'next/link';
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import 'animate.css'; //animate.cssの読込み

/**
 *
 * @returns children
 *
 * ① whileInView：画面に入ったらフェードイン
 *
 */
function FadeInSection({ children }) {
  return (
    <motion.section
      className="mb-5 rounded-xl border border-border bg-surface p-5"
      initial={{ opacity: 0, y: 40 }} // 画面に入る前は透明・40px下
      whileInView={{ opacity: 1, y: 0 }} // 画面に入ったら不透明・定位置へ
      // viewport: whileInView の発火条件を細かく指定する
      //   once: true … 一度発火したら、その後は再発火しない
      //   amount: 0.3 … 要素の30%が画面内に入った時点で発火
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      {children}
    </motion.section>
  );
}

// ② whileInView + stagger：入った瞬間から順番にリベール
const listV = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};
const itemV = { hidden: { opacity: 0, x: -24 }, visible: { opacity: 1, x: 0 } };

function StaggerList() {
  const items = ['取得', '整形', '描画', '完了'];
  return (
    // 第6章の variants + stagger と同じ仕組みだが、animate="visible" の
    // 代わりに whileInView="visible" を使うことで、「常に再生」ではなく
    // 「画面に入ったら再生」に変わる。
    <motion.ul
      variants={listV}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.5 }}
      className="m-0 grid list-none gap-2.5 p-0"
    >
      {items.map((t) => (
        // 子要素は variants を渡すだけで、親の "hidden"/"visible" を継承する
        <motion.li
          key={t}
          variants={itemV}
          className="w-full max-w-[320px] rounded-[10px] border border-border bg-surface-2 px-4 py-3"
        >
          {t}
        </motion.li>
      ))}
    </motion.ul>
  );
}

// ③ 何度でも再生する: viewport に once を書かない
function RepeatableSection() {
  return (
    <motion.section
      className="mb-5 rounded-xl border border-border bg-surface p-5"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ amount: 0.3 }} // once を書かない = 何度でも発火
      transition={{ duration: 0.5, ease: 'easeOut' }}
    >
      <strong>何度でもセクション</strong>
      <p className="mb-0 mt-1.5 text-muted">
        画面から出るたびに initial に戻り、再び入ると何度でも再生されます。
        上下にスクロールして試してください。
      </p>
    </motion.section>
  );
}

// ④ 往復（ヨーヨー）で動き続ける: repeat + repeatType
// 「フェードイン（1回だけ）」と「拡大縮小（ずっと往復）」で性質が違うため、
// 外側（登場担当）と内側（往復担当）で motion 要素を分けている。
function PulsingBadge() {
  return (
    <motion.div
      className="mb-5 flex min-h-[100px] items-center justify-center gap-3 rounded-xl border border-border bg-surface p-5"
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.4 }}
    >
      <motion.span
        className="rounded-full bg-accent px-3 py-1 text-sm font-bold text-ink"
        animate={{ scale: [1, 1.15, 1] }} // 1 → 1.15 → 1 の1往復
        transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
      >
        NEW
      </motion.span>
      <span className="text-muted">登場後、ずっと呼吸するように往復します</span>
    </motion.div>
  );
}

// ⑤ useScroll + useTransform：パララックス
//
// ここまでの whileInView は「入った/入っていない」の2値（トリガー式）
// だったのに対し、こちらはスクロール量を 0〜1 の数値として直接受け取り、
// その数値に連動して要素を動かす（スクロールリンク式）。
function Parallax() {
  // ref: この <div> の実体（DOM要素）を直接参照するための箱。
  // useScroll に「どの要素の位置を基準にスクロールを測るか」を
  // 教えるために使う。
  const ref = useRef(null);
  const shouldReduce = useReducedMotion();

  // useScroll: スクロール位置を 0〜1 の進捗値として教えてくれるフック。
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
  // useTransform: ある値の範囲を、別の値の範囲に変換するフック。
  // ここでは scrollYProgress が 0→1 と変化するのに合わせて、
  // y の値を 60→-60（reduce motion なら 0→0）へ滑らかに変換する。
  // これにより「スクロールに連動して要素が上へ移動する」パララックスになる。
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduce ? [0, 0] : [60, -60]
  );

  return (
    <div
      ref={ref}
      className="relative flex h-60 items-center justify-center overflow-hidden rounded-xl border border-border bg-surface"
    >
      {/* style={{ y }} … motion の props ではなく、通常の CSS の
          transform: translateY() に相当する値として y を直接渡している。
          useTransform が返す y は「今の値を常に追跡する特別な値」なので、
          スクロールするたびに自動で再描画され、なめらかに動く。 */}
      <motion.div
        className="flex h-[120px] w-[120px] items-center justify-center rounded-xl bg-gradient-to-br from-accent to-accent-strong font-bold text-ink"
        style={{ y }}
      >
        Parallax
      </motion.div>
    </div>
  );
}

// ⑤ 応用1：animate.cssをuseInViewで発火
//　  useInView は whileInViewの「発火判定だけ」を取り出したようなフック。
//    true / falseのbool値が返ってくるので、classNameの出し分けなど
//    好きな方法で使える。ここではMotion自体のアニメではなく
//    別ライブラリ animate.cssのクラス名を切り替えるために使っている。

function AnimateCssReveal() {
  const ref = useRef(null);
  // once: true … 一度 true になったら false に戻らない（1回だけ再生）
  // amount: 0.4 … 要素の40%が見えたら true にする
  const inView = useInView(ref, { amount: 0.4 });
  return (
    <div
      ref={ref}
      // 画面に入る前は opacity-0（透明）で隠しておき、
      // 入った瞬間に animate.css の "fadeInUp" アニメ用クラスに切り替える
      className={inView ? 'animate__animated animate__rubberBand' : 'opacity-0'}
    >
      <div className="rounded-xl border border-border bg-surface p-5">
        animate.css の <code>fadeInUp</code> を、Motion の{' '}
        <code>useInView</code> で 「画面に入ったら」発火させています。
      </div>
    </div>
  );
}

export default function ScrollPage() {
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
        第9章
      </p>
      <h1>スクロールアニメーション</h1>
      <p className="mb-6 text-muted">
        下にスクロールしてください。最上部の帯が進捗バー（スクロールリンク）です。
      </p>

      <h2>① スクロールトリガー（whileInView）</h2>
      <p className="mt-1 text-[13px] text-muted">
        画面に入った瞬間にフェードイン。once で一度だけ。
      </p>
      <FadeInSection>
        <strong>セクションA</strong>
        <p className="mb-0 mt-1.5 text-muted">
          initial → whileInView で、入ったときに再生されます。
        </p>
      </FadeInSection>
      <FadeInSection>
        <strong>セクションB</strong>
        <p className="mb-0 mt-1.5 text-muted">
          さらにスクロールすると、これも入った瞬間に現れます。
        </p>
      </FadeInSection>

      <h2>② トリガー + stagger</h2>
      <p className="mt-1 text-[13px] text-muted">
        入った瞬間から子が順番にリベール。
      </p>
      <div className="mb-5 rounded-xl border border-border bg-surface p-5">
        <StaggerList />
      </div>

      <h2>③ 何度でも再生する</h2>
      <p className="mt-1 text-[13px] text-muted">
        <code>viewport</code> に <code>once</code> を書かない（既定は false）。
      </p>
      <RepeatableSection />

      <h2>④ 往復（ヨーヨー）で動き続ける</h2>
      <p className="mt-1 text-[13px] text-muted">
        <code>transition</code> の <code>repeat</code> + <code>repeatType</code>
        。
      </p>
      <PulsingBadge />

      <h2>⑤ スクロールリンク（useScroll + useTransform）</h2>
      <p className="mt-1 text-[13px] text-muted">
        スクロール量に比例して中のブロックが上下する（パララックス）。
      </p>
      <Parallax />

      <h2 className="mt-10">応用1: animate.css × useInView</h2>
      <p className="mt-1 text-[13px] text-muted">
        animate.css は「動き」担当、Motion の useInView は「発火」担当。
      </p>
      <AnimateCssReveal />

      {/* スクロール量を確保するための余白 */}
      <div className="h-[40vh]" />
    </main>
  );
}
