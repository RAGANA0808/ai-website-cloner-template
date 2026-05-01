import { VOICES_FULL } from "@/lib/content";

function renderQuote(full: string) {
  // Split on **bold** markers and render highlights with accent color
  const parts = full.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((p, i) => {
    if (p.startsWith("**") && p.endsWith("**")) {
      const text = p.slice(2, -2);
      return (
        <strong key={i} className="text-[var(--accent)] font-black">
          {text}
        </strong>
      );
    }
    return <span key={i}>{p}</span>;
  });
}

export function Voices() {
  return (
    <section className="sec bg-white">
      <div className="container-max">
        <p className="section-eyebrow">Voices</p>
        <h2 className="section-title">導入企業の声</h2>

        <div className="mt-12 grid md:grid-cols-3 gap-5">
          {VOICES_FULL.map((v, i) => (
            <article
              key={i}
              className="relative rounded-2xl bg-white border border-[var(--border)] p-7 md:p-8 shadow-[var(--shadow-sm)]"
            >
              <span
                aria-hidden
                className="absolute top-5 left-6 text-[64px] leading-none text-[var(--accent-soft)] font-serif select-none"
              >
                &ldquo;
              </span>
              <p className="relative mt-6 text-[15px] leading-[1.95] text-[var(--ink)]">
                {renderQuote(v.full)}
              </p>
              <div className="mt-6 pt-5 border-t border-[var(--border)]">
                <p className="text-[13px] font-bold text-[var(--ink)]">
                  {v.industry}
                </p>
                <p className="mt-0.5 text-[12px] text-[var(--muted)]">
                  {v.role}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
