import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, CheckIcon } from "@/components/icons";

export function Hero() {
  return (
    <section className="hero relative overflow-hidden bg-gradient-to-br from-white via-[#fff8f3] to-[#ffeede] pt-28 md:pt-32 pb-16">
      <div className="container-max grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] gap-12 lg:gap-12 items-center">
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 border border-[var(--accent)]/30 backdrop-blur-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
            <span className="text-[12px] font-semibold tracking-[0.14em] text-[var(--accent2)]">
              DIGIRISE × CLAUDE CODE — 限定数社で対応
            </span>
          </div>

          <h1 className="mt-6 text-[44px] md:text-[56px] lg:text-[60px] leading-[1.15] font-black tracking-tight text-[var(--ink)]">
            <span className="whitespace-nowrap">Claude Codeで</span>
            <br />
            <span className="whitespace-nowrap">
              <span className="text-[var(--accent)]">AI駆動経営</span>を実現。
            </span>
          </h1>

          <p className="mt-8 text-[15px] md:text-[16px] leading-[1.9] text-[var(--ink2)] max-w-[540px]">
            <strong className="font-bold">Claude Code 研修</strong> と{" "}
            <strong className="font-bold">Claude Code コンサルティング</strong>{" "}
            の2本柱で、貴社を
            <strong className="font-bold">AI駆動で超効率的な体制</strong>
            へ。現場〜経営まで一気通貫でサポートします。優秀なコンサルティング担当の数には限りがあるため、今回は
            <strong className="font-bold">先着順で数社限定</strong>
            でのご提供となります。
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="#contact"
              className="inline-flex items-center gap-2.5 h-14 px-8 rounded-full bg-[var(--accent)] text-white font-bold text-[15px] shadow-[var(--shadow-glow)] hover:bg-[var(--accent2)] hover:-translate-y-0.5 transition-all"
            >
              資料請求・お問い合わせ
              <ArrowRightIcon className="w-4 h-4" />
            </Link>
            <Link
              href="#services"
              className="inline-flex items-center justify-center h-14 px-8 rounded-full bg-white border border-[var(--border2)] text-[var(--ink)] font-bold text-[15px] hover:border-[var(--ink)] hover:bg-[var(--bg2)] transition-all"
            >
              サービス詳細
            </Link>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-2 text-[13px] text-[var(--ink2)]">
            {[
              "AI導入支援実績500社以上",
              "累計4万名+が受講",
              "Claude Code関連の登壇 多数",
            ].map((t) => (
              <li key={t} className="flex items-center gap-1.5">
                <CheckIcon className="w-4 h-4 text-[var(--accent)]" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          <div className="relative aspect-[3/2] rounded-2xl overflow-hidden">
            <Image
              src="/images/v3/hero_automation_v3.webp"
              alt="Claude Codeで業務自動化されている画面群"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          {/* Floating badges */}
          <div className="absolute -top-4 right-6 md:right-10 bg-white rounded-2xl shadow-[var(--shadow-lg)] px-5 py-4 flex items-center gap-3">
            <div className="text-[28px] md:text-[34px] font-black text-[var(--accent)] leading-none">
              90%
            </div>
            <div className="text-[12px] font-medium text-[var(--ink2)] leading-tight">
              自社特定業務を
              <br />
              自動化
            </div>
          </div>

          <div className="absolute -bottom-4 -left-2 md:left-4 bg-white rounded-2xl shadow-[var(--shadow-lg)] px-5 py-4">
            <div className="text-[28px] md:text-[34px] font-black text-[var(--ink)] leading-none">
              500<span className="text-[var(--accent)]">+</span>
            </div>
            <div className="mt-1 text-[12px] font-medium text-[var(--ink2)] leading-tight">
              AI導入支援実績企業
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
