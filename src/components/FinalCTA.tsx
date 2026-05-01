import Link from "next/link";
import { ArrowRightIcon, FacebookIcon, XSocialIcon } from "@/components/icons";

export function FinalCTA() {
  return (
    <section id="contact" className="cta-sec relative overflow-hidden bg-white py-24 md:py-32">
      {/* subtle bg ring decoration */}
      <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
        <div className="w-[800px] h-[800px] rounded-full border border-[var(--accent-soft)] opacity-50" />
      </div>

      <div className="container-max relative text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--accent-soft)]">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
          <span className="text-[12px] font-semibold tracking-[0.14em] text-[var(--accent2)]">
            限定数社で対応
          </span>
        </div>

        <h2 className="mt-6 text-[40px] md:text-[60px] lg:text-[68px] font-black leading-[1.15] tracking-tight text-[var(--ink)]">
          AI駆動経営、
          <br />
          <span className="text-[var(--accent)]">はじめませんか。</span>
        </h2>

        <p className="mt-6 text-[15px] md:text-[16px] leading-[1.9] text-[var(--ink2)] max-w-[640px] mx-auto">
          優秀なコンサルタントが揃った今だからこそ実現できる支援体制。
          <br />
          枠が埋まり次第、募集を締め切ります。
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="#contact"
            className="inline-flex items-center gap-2 h-14 px-8 rounded-full bg-[var(--accent)] text-white font-bold text-[15px] shadow-[var(--shadow-glow)] hover:bg-[var(--accent2)] hover:-translate-y-0.5 transition-all"
          >
            資料請求・お問い合わせ
            <ArrowRightIcon className="w-4 h-4" />
          </Link>
          <Link
            href="#services"
            className="inline-flex items-center justify-center h-14 px-8 rounded-full bg-white border border-[var(--border2)] text-[var(--ink)] font-bold text-[15px] hover:border-[var(--ink)] hover:bg-[var(--bg2)] transition-all"
          >
            サービス詳細を見る
          </Link>
        </div>

        <p className="mt-6 text-[12px] text-[var(--muted)]">
          お問合せ後、1営業日以内にご返信 • 相談無料 • しつこい営業なし
        </p>

        <div className="mt-12 flex items-center justify-center gap-3">
          <span className="text-[12px] tracking-[0.18em] font-bold text-[var(--muted)]">
            SHARE
          </span>
          <Link
            href="https://twitter.com/intent/tweet?url=https://claudecode.digirise.ai"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 h-9 px-4 rounded-full border border-[var(--border)] text-[12px] font-bold text-[var(--ink)] hover:bg-[var(--ink)] hover:text-white hover:border-[var(--ink)] transition-colors"
          >
            <XSocialIcon className="w-3.5 h-3.5" />
            Xでシェア
          </Link>
          <Link
            href="https://www.facebook.com/sharer/sharer.php?u=https://claudecode.digirise.ai"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 h-9 px-4 rounded-full border border-[var(--border)] text-[12px] font-bold text-[var(--ink)] hover:bg-[#1877f2] hover:text-white hover:border-[#1877f2] transition-colors"
          >
            <FacebookIcon className="w-3.5 h-3.5" />
            Facebookでシェア
          </Link>
        </div>
      </div>
    </section>
  );
}
