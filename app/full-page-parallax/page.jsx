'use client';
import Link from 'next/link';
import { useRef } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';

const slides = [
  {
    id: 0,
    title: 'スライド1',
    subtitle: '文字はほぼ動かず、背景の写真だけがゆっくりパンします',
    image: 'https://i.postimg.cc/kXq9Qmnj/bgd1.jpg',
    textEffect: 'liftAway',
  },
  {
    id: 1,
    title: 'スライド2',
    subtitle: '画面の中央に来たとき、ズームしながらフェードインします',
    image: 'https://i.postimg.cc/W14vywqg/photo-1424746219973-8fe3bd07d8e3.jpg',
    textEffect: 'zoomFade',
  },
  {
    id: 2,
    title: 'スライド3',
    subtitle: '回転しながら横にスライドして現れます',
    image: 'https://i.postimg.cc/TY0xQ41T/photo-1433840496881-cbd845929862.jpg',
    textEffect: 'slideRotate',
  },
];

// 文字用の動き方プリセット。sectionProgress（このセクションが画面を
// 通過する進捗、0〜1）から、3種類ぶんの MotionValue をまとめて作り、
// 最後に effectName に応じて必要な分だけ選んで返す。
// （常に同じ順番・同じ数だけ useTransform を呼ぶことで、
//   「どの分岐に入っても hooks の呼び出し順が変わらない」ようにしている）
function useTextMotion(effectName, sectionProgress, shouldReduce) {
  // liftAway: 文字はほぼ動かさず、背景（写真）だけが大きくパンする。
  // 前回の教訓のとおり、文字を大きく動かすと背景との差が
  // かえって分かりにくくなるので、あえて控えめにしている。
  const liftY = useTransform(
    sectionProgress,
    [0, 1],
    shouldReduce ? ['0%', '0%'] : ['6%', '-6%']
  );

  // zoomFade: 画面の中心に来た瞬間(0.5)に実寸・不透明になり、
  // 入ってくる/出ていくときは縮んで薄くなる。
  const zoomScale = useTransform(
    sectionProgress,
    [0, 0.5, 1],
    shouldReduce ? [1, 1, 1] : [0.85, 1, 0.85]
  );
  const zoomOpacity = useTransform(
    sectionProgress,
    [0, 0.5, 1],
    [0.35, 1, 0.35]
  );

  // slideRotate: 回転しながら左右にスライドして現れて消える。
  const rotateX = useTransform(
    sectionProgress,
    [0, 0.5, 1],
    shouldReduce ? ['0%', '0%', '0%'] : ['-16%', '0%', '16%']
  );
  const rotateDeg = useTransform(
    sectionProgress,
    [0, 0.5, 1],
    shouldReduce ? [0, 0, 0] : [-8, 0, 8]
  );
  const rotateOpacity = useTransform(
    sectionProgress,
    [0, 0.5, 1],
    [0.4, 1, 0.4]
  );

  if (effectName === 'zoomFade') {
    return { scale: zoomScale, opacity: zoomOpacity };
  }
  if (effectName === 'slideRotate') {
    return { x: rotateX, rotate: rotateDeg, opacity: rotateOpacity };
  }
  return { y: liftY, opacity: 1 };
}

function ParallaxSection({ slide }) {
  // 手順②: このセクション自身を基準にスクロール進捗を測る
  const ref = useRef(null);
  const shouldReduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  // 手順③: 背景は写真をわずかにパンさせるだけ（-12%〜12%）。
  // 大きく動かしすぎると bg-cover の余白から縁が見えてしまうので、
  // 見えない範囲に収めている。
  const bgY = useTransform(
    scrollYProgress,
    [0, 1],
    shouldReduce ? ['0%', '0%'] : ['-12%', '12%']
  );

  const textMotion = useTextMotion(
    slide.textEffect,
    scrollYProgress,
    shouldReduce
  );
  return (
    <section
      ref={ref}
      className="relative flex h-screen items-center justify-center overflow-hidden"
    >
      <motion.div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${slide.image})`, y: bgY }}
      ></motion.div>
      {/* 写真の上に暗いオーバーレイを敷いて、文字を読みやすくする */}
      <div className="absolute inset-0 bg-black/40" />
      {/* テキスト関連コンテンツ */}
      <motion.div
        className="relative mx-auto max-w-lg px-6 text-center text-white"
        style={textMotion}
      >
        <p className="text-3xl font-bold uppercase tracking-wide sm:text-5xl">
          {slide.title}
        </p>
        <p className="mt-4 text-sm text-white/80 sm:text-base">
          {slide.subtitle}
        </p>
      </motion.div>
    </section>
  );
}

export default function FullPageParallax() {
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
        {slides.map((slide) => (
          <ParallaxSection key={slide.id} slide={slide} />
        ))}
        {/* {slides.map((slide) => (
          <section key={slide.id}>
            <div
              className="image__wrapper"
              style={
                {
                  backgroundImage: `url(${slide.image})`,
                  backgroundSize: 'cover',
                  minHeight: '100vh',
                }
              }
            >
            </div>
            <div className="overlay"></div>
            <div className="text__wrapper">
              <h2 className="title">{slide.title}</h2>
              <p className="subtitle">{slide.subtitle}</p>
            </div>
          </section>
        ))} */}
      </main>
    </>
  );
}
