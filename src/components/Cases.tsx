const COMPARISONS = [
  { task: "議事録作成", before: "60分", after: "5分", reduction: "92%↓" },
  { task: "メール下書き", before: "15分", after: "2分", reduction: "87%↓" },
  { task: "提案書作成", before: "4時間", after: "30分", reduction: "88%↓" },
  { task: "リサーチ業務", before: "2時間", after: "15分", reduction: "88%↓" },
  { task: "データ整理・分類", before: "60分", after: "5分", reduction: "92%↓" },
];

export function Cases() {
  return (
    <section id="cases" className="sec bg-[var(--deep)] text-white">
      <div className="container-max">
        <p className="section-eyebrow text-[var(--accent-light)]">
          Automation Cases
        </p>
        <h2 className="text-[28px] md:text-[42px] font-black tracking-tight leading-[1.2]">
          自社特定業務の<span className="text-[var(--accent-light)]">90%</span>を自動化
        </h2>
        <p className="mt-4 text-[15px] text-white/70 max-w-[680px]">
          代表・茶圓が実証済み。再現可能なノウハウを貴社にインストールします
        </p>

        {/* Headline metrics */}
        <div className="mt-10 grid md:grid-cols-3 gap-5">
          <div className="rounded-2xl bg-white/5 border border-white/10 p-6">
            <p className="text-[11px] tracking-[0.18em] text-[var(--accent-light)] font-bold">
              特定業務の自動化率
            </p>
            <p className="mt-3 text-[48px] md:text-[56px] font-black leading-none">
              90<span className="text-[28px] md:text-[32px] text-white/60">%</span>
            </p>
          </div>
          <div className="rounded-2xl bg-white/5 border border-white/10 p-6">
            <p className="text-[11px] tracking-[0.18em] text-[var(--accent-light)] font-bold">
              平均削減時間 / 1名
            </p>
            <p className="mt-3 text-[48px] md:text-[56px] font-black leading-none">
              月160<span className="text-[28px] md:text-[32px] text-white/60">時間</span>
            </p>
          </div>
          <div className="rounded-2xl bg-white/5 border border-white/10 p-6">
            <p className="text-[11px] tracking-[0.18em] text-[var(--accent-light)] font-bold">
              年間人件費削減（10名換算）
            </p>
            <p className="mt-3 text-[48px] md:text-[56px] font-black leading-none">
              ¥1,200<span className="text-[28px] md:text-[32px] text-white/60">万</span>
            </p>
          </div>
        </div>

        {/* Comparison table */}
        <div className="mt-10 rounded-2xl bg-white/5 border border-white/10 overflow-hidden">
          <div className="grid grid-cols-[1.5fr_1fr_1fr_1fr] px-6 py-3 bg-white/5 text-[12px] text-white/70 font-medium">
            <span>業務</span>
            <span className="text-center text-white/50">
              Before（手作業）
            </span>
            <span className="text-center text-[var(--accent-light)] font-bold">
              After（Claude Code）
            </span>
            <span className="text-right">削減率</span>
          </div>
          <div className="divide-y divide-white/10">
            {COMPARISONS.map((c) => (
              <div
                key={c.task}
                className="grid grid-cols-[1.5fr_1fr_1fr_1fr] px-6 py-4 items-center"
              >
                <span className="text-[14px] font-bold">{c.task}</span>
                <span className="text-center text-[15px] text-white/50 line-through">
                  {c.before}
                </span>
                <span className="text-center text-[18px] font-black text-[var(--accent-light)]">
                  {c.after}
                </span>
                <span className="text-right text-[13px] font-bold text-white/85">
                  {c.reduction}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
