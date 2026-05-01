import { ArrowRightIcon } from "@/components/icons";
import { CURRICULUM_CATEGORIES, CURRICULUM_GROUPS } from "@/lib/content";

const VARIANT_HEADER: Record<string, string> = {
  orange: "bg-[#fff1e6] text-[var(--accent2)] border-[#f9d4b8]",
  orangeDark: "bg-[var(--accent)] text-white border-transparent",
  black: "bg-[var(--ink)] text-white border-transparent",
};

const VARIANT_TAG: Record<string, string> = {
  orange: "bg-[var(--accent-soft)] text-[var(--accent2)]",
  orangeDark: "bg-white/15 text-white",
  black: "bg-white/15 text-white",
};

const VARIANT_BANNER: Record<string, string> = {
  orange: "bg-[var(--accent)] text-white",
  orangeDark: "bg-[var(--accent)] text-white",
  black: "bg-[var(--ink)] text-white",
};

export function Curriculum() {
  return (
    <section id="curriculum" className="sec bg-[var(--bg2)]">
      <div className="container-max">
        <p className="section-eyebrow">Curriculum</p>
        <h2 className="section-title">
          動画研修「Claude編」
          <span className="text-[var(--accent)]"> 5時間 / 全60本</span>
        </h2>
        <p className="mt-4 text-[15px] text-[var(--muted)] max-w-[680px]">
          入門〜上級まで、レベル別に体系化されたカリキュラム。社員一人ひとりのスキルに合わせて学べます。
        </p>

        {/* Category cards */}
        <div className="mt-12 grid md:grid-cols-3 gap-5">
          {CURRICULUM_CATEGORIES.map((c) => (
            <article
              key={c.level}
              className="rounded-2xl bg-white border border-[var(--border)] overflow-hidden shadow-[var(--shadow-sm)]"
            >
              <div
                className={`px-6 py-5 border-b ${
                  VARIANT_HEADER[c.variant]
                } flex items-baseline gap-3`}
              >
                <span className="text-[18px] tracking-wider">{c.star}</span>
                <span className="text-[16px] font-bold">{c.level}</span>
                <span className="ml-auto text-[12px] opacity-80">
                  {c.category}
                </span>
              </div>
              <div className="px-6 py-6">
                <p className="text-[15px] font-bold text-[var(--ink)] leading-snug">
                  {c.audience}
                </p>
                <p className="mt-2 text-[13px] text-[var(--muted)] leading-relaxed">
                  {c.detail}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {c.tags.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-full bg-[var(--bg2)] border border-[var(--border)] text-[12px] font-medium text-[var(--ink2)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-5 flex justify-end">
                  <ArrowRightIcon className="w-4 h-4 text-[var(--muted2)]" />
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Full curriculum list */}
        <h3 className="mt-20 text-center text-[22px] md:text-[26px] font-bold text-[var(--ink)]">
          全カリキュラム一覧
        </h3>

        <div className="mt-8 grid md:grid-cols-3 gap-5">
          {CURRICULUM_GROUPS.map((group) => (
            <div
              key={group.number}
              className="rounded-2xl bg-white border border-[var(--border)] overflow-hidden"
            >
              <div className={`px-5 py-3 ${VARIANT_BANNER[group.variant]}`}>
                <span className="text-[14px] font-black tracking-tight mr-3">
                  {group.number}
                </span>
                <span className="text-[14px] font-bold">{group.title}</span>
              </div>
              <div className="divide-y divide-[var(--border)]">
                {group.modules.map((m) => (
                  <div key={m.title} className="px-5 py-4">
                    <p className="text-[14px] font-bold text-[var(--ink)] mb-2">
                      {m.title}
                    </p>
                    <ul className="space-y-1.5">
                      {m.bullets.map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-2 text-[12px] text-[var(--ink2)] leading-relaxed"
                        >
                          <span className="mt-1.5 w-1 h-1 rounded-full bg-[var(--accent)] shrink-0" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center text-[12px] text-[var(--muted)]">
          受講者の理解度に合わせて段階的にレベルアップ
        </p>
      </div>
    </section>
  );
}
