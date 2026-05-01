import { SUPPORT_FLOW } from "@/lib/content";

export function Flow() {
  return (
    <section id="flow" className="sec bg-[var(--bg2)]">
      <div className="container-max">
        <p className="section-eyebrow">Flow</p>
        <h2 className="section-title">ご支援までの流れ</h2>
        <p className="mt-4 text-[15px] text-[var(--muted)] max-w-[680px]">
          お問い合わせから最短2週間でキックオフ。その後の定着まで一気通貫で伴走します。
        </p>

        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-5 relative">
          {/* Dotted connector */}
          <div className="hidden md:block absolute top-[68px] left-[12.5%] right-[12.5%] border-t border-dashed border-[var(--border2)]" />

          {SUPPORT_FLOW.map((s) => (
            <article
              key={s.step}
              className="relative bg-white border border-[var(--border)] rounded-2xl p-6 text-center shadow-[var(--shadow-sm)]"
            >
              <div className="mx-auto w-12 h-12 rounded-full bg-[var(--accent)] text-white flex items-center justify-center text-[20px] font-black">
                {s.step}
              </div>
              <h3 className="mt-5 text-[16px] font-bold text-[var(--ink)]">
                {s.title}
              </h3>
              <p className="mt-2 text-[12px] text-[var(--muted)] leading-relaxed whitespace-pre-line">
                {s.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
