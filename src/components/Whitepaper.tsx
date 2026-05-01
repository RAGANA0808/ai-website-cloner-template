import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";

export function Whitepaper() {
  return (
    <section className="bg-[var(--ink)] text-white py-24 md:py-32 relative overflow-hidden">
      {/* Subtle radial glow */}
      <div className="absolute inset-0 pointer-events-none opacity-50">
        <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[var(--accent)]/10 rounded-full blur-3xl" />
      </div>

      <div className="container-max relative grid lg:grid-cols-[1.1fr_1fr] gap-12 items-center">
        <div>
          <span className="inline-block px-4 py-1.5 rounded-full bg-[var(--accent)] text-[12px] font-bold tracking-[0.14em]">
            FREE WHITEPAPER
          </span>
          <h2 className="mt-6 text-[36px] md:text-[48px] font-black leading-[1.2] tracking-tight">
            Claude Code
            <br />
            <span className="text-[var(--accent-light)]">企業導入の落とし穴</span>
          </h2>
          <p className="mt-6 text-[15px] leading-[1.9] text-white/80 max-w-[520px]">
            AI導入支援500社以上の知見から見えた、よくある10の落とし穴と回避策を1冊にまとめた資料を無料配布中。失敗する企業と成功する企業の決定的な違いがわかります。
          </p>

          <div className="mt-10 flex flex-col gap-3 max-w-[420px]">
            <Link
              href="#contact"
              className="group relative inline-flex items-center justify-between gap-3 h-[68px] px-7 rounded-full bg-[var(--accent)] hover:bg-[var(--accent2)] transition-all shadow-[var(--shadow-glow)]"
            >
              <span className="flex flex-col items-center text-center w-full">
                <span className="text-[11px] tracking-[0.18em] text-white/80">
                  ＼ 無料配布中 ／
                </span>
                <span className="text-[16px] font-bold">
                  サービス資料はこちら
                </span>
              </span>
              <ArrowRightIcon className="absolute right-7 w-4 h-4" />
            </Link>
            <Link
              href="#contact"
              className="group relative inline-flex items-center justify-between gap-3 h-[68px] px-7 rounded-full bg-white/10 hover:bg-white/15 border border-white/15 transition-all"
            >
              <span className="flex flex-col items-center text-center w-full">
                <span className="text-[11px] tracking-[0.18em] text-white/70">
                  ＼ ご相談だけでもOK ／
                </span>
                <span className="text-[16px] font-bold">お問い合わせはこちら</span>
              </span>
              <ArrowRightIcon className="absolute right-7 w-4 h-4" />
            </Link>
          </div>

          <p className="mt-6 text-[12px] text-white/50">
            ※ Claude Codeレクチャー3,000名以上 / AI導入支援500社以上 / 2026年4月時点
          </p>
        </div>

        <div className="relative aspect-[4/3] rounded-2xl bg-white/5 border border-white/10 overflow-hidden">
          <Image
            src="/images/v3/whitepaper_cover_v3.webp"
            alt="Claude Code 企業導入の落とし穴 ホワイトペーパー"
            fill
            sizes="(max-width: 1024px) 100vw, 45vw"
            className="object-contain p-6"
          />
        </div>
      </div>
    </section>
  );
}
