import {
  BarChartIcon,
  CalendarIcon,
  DatabaseIcon,
  FileTextIcon,
  FolderIcon,
  GlobeIcon,
  MailIcon,
  MicIcon,
  TrendingDownIcon,
} from "@/components/icons";
import { USE_CASES } from "@/lib/content";

const ICONS = [
  MicIcon,
  MailIcon,
  FileTextIcon,
  DatabaseIcon,
  FileTextIcon,
  FileTextIcon,
  FileTextIcon,
  BarChartIcon,
  FileTextIcon,
  GlobeIcon,
  FolderIcon,
  BarChartIcon,
];

const VARIANT_BG: Record<string, string> = {
  orange: "bg-[var(--accent)]",
  black: "bg-[var(--ink)]",
  orangeLight: "bg-[#f4b896]",
};

export function UseCases() {
  return (
    <section id="usecases" className="sec bg-[var(--bg2)]">
      <div className="container-max">
        <p className="section-eyebrow">Use Cases</p>
        <h2 className="section-title">Claude Code 活用事例</h2>
        <p className="mt-4 text-[15px] text-[var(--muted)] max-w-[760px]">
          茶圓の自社特定業務で90%自動化を実証。あらゆるホワイトカラー業務に適用可能です。
        </p>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {USE_CASES.map((uc, i) => {
            const Icon = ICONS[i] ?? FileTextIcon;
            return (
              <article
                key={uc.number}
                className="bg-white rounded-2xl border border-[var(--border)] overflow-hidden flex flex-col shadow-[var(--shadow-sm)] hover:shadow-[var(--shadow-md)] transition-shadow"
              >
                <div
                  className={`relative h-[140px] flex items-center justify-center text-white ${
                    VARIANT_BG[uc.variant]
                  } overflow-hidden`}
                >
                  {/* Decorative bubble bg */}
                  <div className="absolute -top-6 -right-6 w-24 h-24 rounded-full bg-white/10" />
                  <div className="absolute -bottom-8 -left-4 w-20 h-20 rounded-full bg-white/10" />
                  <Icon className="relative w-12 h-12" />
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <span className="text-[12px] font-bold text-[var(--accent)] tracking-wider">
                    {uc.number}
                  </span>
                  <h3 className="mt-1 text-[16px] font-bold text-[var(--ink)] leading-snug">
                    {uc.title}
                  </h3>
                  <p className="mt-2 text-[12px] leading-relaxed text-[var(--muted)] flex-1">
                    {uc.description}
                  </p>
                  <div className="mt-4 pt-4 border-t border-dashed border-[var(--border)] flex items-center gap-3">
                    <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[var(--accent-soft)] text-[var(--accent2)] text-[11px] font-bold">
                      <TrendingDownIcon className="w-3 h-3" />
                      {uc.reduction}
                    </span>
                    <span className="text-[12px] text-[var(--muted)] font-medium">
                      {uc.before}→{uc.after}
                      {uc.unit}
                    </span>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-10 text-center text-[14px] text-[var(--muted)]">
          上記はほんの一例。
          <strong className="text-[var(--ink)] font-bold">
            議事録・経費精算・人事評価・採用業務・カスタマーサポート
          </strong>
          など、あらゆるホワイトカラー業務に適用可能です。
        </p>
      </div>
    </section>
  );
}
