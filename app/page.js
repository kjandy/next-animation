import Link from 'next/link';

const demos = [
  {
    num: '第4章',
    href: '/basics',
    title: '基本: initial / animate / transition',
    desc: 'ふわっと現れる。すべての土台になる3つの props。',
  },
  {
    num: '第5章',
    href: '/gestures',
    title: 'ジェスチャー: whileHover / whileTap',
    desc: 'マウスを乗せると膨らみ、押すとへこむ。手触りの演出。',
  },
  {
    num: '第6章',
    href: '/variants',
    title: 'variants と stagger',
    desc: '状態に名前を付け、リストを時間差でパラパラと表示する。',
  },
  {
    num: '第7章',
    href: '/presence',
    title: 'AnimatePresence（モーダル・トースト）',
    desc: 'React では難しい「消えるときのアニメ」を実現する。',
  },
  {
    num: '第8章 発展',
    href: '/dynamic-list',
    title: '動的リストの退場アニメ（問題 → 解決）',
    desc: '❌ CSS transition だけでは動かない例と ✅ AnimatePresence の解決を比較。',
  },
  {
    num: '第9章',
    href: '/scroll',
    title: 'スクロールアニメーション',
    desc: 'whileInView / useScroll / パララックス、発展で animate.css も。',
  },
  {
    num: '第10章 発展',
    href: '/parallax',
    title: 'パララックス詳細編',
    desc: 'ref → useScroll → useTransform → style の4手順を、縦/横/拡大で比較。',
  },
  {
    num: '番外編1',
    href: '/full-page-parallax',
    title: 'フルページ・パララックス',
    desc: '実スクロールに連動する写真パララックス。文字は3種類の動き方を比較。',
  },
  {
    num: '番外編2',
    href: '/underwater-parallax',
    title: '泡パララックス（シンプル版）',
    desc: '2枚の泡タイル画像の background-position をずらすだけの手軽な手法。',
  },
];

export default function Home() {
  return (
    <main className="mx-auto max-w-2xl px-5 pb-20 pt-8">
      <p className="mt-6 text-xs font-semibold uppercase tracking-wider text-accent">
        Next.js × Motion
      </p>
      <h1>UI マイクロアニメーション入門</h1>
      <p className="mb-6 text-muted">
        各デモページを開いてみましょう。ページを移動するときの フェード遷移は{' '}
        <code>app/template.jsx</code> が担当しています。
      </p>

      <nav className="mt-6 grid gap-3">
        {demos.map((d) => (
          <Link
            key={d.href}
            href={d.href}
            className="block rounded-xl border border-border bg-surface px-5 py-[18px] transition-colors hover:border-accent"
          >
            <span className="text-[13px] font-bold tracking-wide text-accent">
              {d.num}
            </span>
            <p className="my-0.5 text-[17px] font-semibold">{d.title}</p>
            <p className="m-0 text-sm text-muted">{d.desc}</p>
          </Link>
        ))}
      </nav>
    </main>
  );
}
