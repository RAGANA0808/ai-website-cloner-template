import { StarIcon } from "@/components/icons";
import { STATS } from "@/lib/content";

export function Stats() {
  return (
    <section className="sec bg-white">
      <div className="container-max">
        <div className="flex justify-center mb-4">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[var(--ink)] text-white">
            <StarIcon className="w-3.5 h-3.5 text-[var(--accent-light)]" />
            <span className="text-[14px] font-bold">Claude Code 支援実績</span>
            <span className="ml-1 px-2 py-0.5 rounded-full bg-[var(--accent)] text-white text-[12px] font-bold">
              圧倒的！
            </span>
          </div>
        </div>
        <h2 className="text-center text-[22px] md:text-[28px] font-bold text-[var(--ink)]">
          業種・規模を問わず、全国の法人が導入中
        </h2>
        <p className="text-center text-[12px] text-[var(--muted)] mt-2">
          ※ 2026年4月時点
        </p>

        <div className="mt-12 grid grid-cols-2 md:grid-cols-5 gap-y-10 gap-x-4">
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <div className="flex items-baseline justify-center gap-1">
                <span className="text-[56px] md:text-[64px] font-black text-[var(--ink)] leading-none tracking-tight">
                  {s.number}
                </span>
                <span className="text-[18px] md:text-[20px] font-bold text-[var(--accent)]">
                  {s.unit}
                </span>
              </div>
              <p className="mt-3 text-[13px] text-[var(--muted)] font-medium">
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
