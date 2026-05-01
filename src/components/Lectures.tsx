import Image from "next/image";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/icons";
import { LECTURES } from "@/lib/content";

export function Lectures() {
  return (
    <section id="lectures" className="sec bg-[var(--deep)] text-white">
      <div className="container-max">
        <p className="section-eyebrow text-[var(--accent-light)]">
          Lectures &amp; Track Record
        </p>
        <h2 className="text-[28px] md:text-[42px] font-black tracking-tight">
          Claude Code 講演実績多数
        </h2>
        <p className="mt-4 text-[15px] text-white/70 max-w-[680px]">
          日本最大級規模の展示会含め、累計3,000名以上にClaude Codeをレクチャー。
        </p>

        {/* Hero crowd photos */}
        <div className="mt-10 grid md:grid-cols-2 gap-5">
          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden">
            <Image
              src="/images/lecture_crowd_1.png"
              alt="東京ビッグサイト Claude Code実践講座"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          <div className="relative aspect-[16/9] rounded-2xl overflow-hidden">
            <Image
              src="/images/lecture_crowd_2.png"
              alt="Claude Code講座（会場満員）"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* Carousel */}
        <div className="mt-12 flex items-center justify-between">
          <h3 className="text-[14px] font-bold text-white/70">
            セミナー・講演一覧
          </h3>
          <div className="flex gap-2">
            <button
              type="button"
              aria-label="前へ"
              className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors"
            >
              <ArrowLeftIcon className="w-4 h-4" />
            </button>
            <button
              type="button"
              aria-label="次へ"
              className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors"
            >
              <ArrowRightIcon className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="mt-6 flex gap-5 overflow-x-auto no-scrollbar -mx-6 px-6 pb-2 snap-x">
          {LECTURES.map((l, i) => (
            <article
              key={`${l.title}-${i}`}
              className="snap-start shrink-0 w-[280px] md:w-[300px] rounded-2xl bg-white/5 border border-white/10 overflow-hidden"
            >
              {l.image && (
                <div className="relative aspect-[4/5] bg-black/30 overflow-hidden">
                  <Image
                    src={l.image}
                    alt={l.title}
                    fill
                    sizes="300px"
                    className="object-cover"
                  />
                  {l.badge && (
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[var(--accent)] text-white text-[11px] font-bold">
                      {l.badge}
                    </span>
                  )}
                </div>
              )}
              <div className="p-4">
                <p className="text-[11px] text-white/60 font-medium">
                  {l.subtitle}
                </p>
                <h4 className="mt-1 text-[15px] font-bold leading-snug">
                  {l.title}
                </h4>
                <p className="mt-2 text-[11px] text-white/50">{l.meta}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
