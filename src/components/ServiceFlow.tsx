import {
  BrushIcon,
  CodeIcon,
  GraduationCapIcon,
  SearchIcon,
  UploadIcon,
} from "@/components/icons";
import { FLOW_STEPS } from "@/lib/content";

const STEP_ICONS = [SearchIcon, UploadIcon, GraduationCapIcon, CodeIcon, BrushIcon];

export function ServiceFlow() {
  return (
    <section id="flow-detail" className="sec bg-white">
      <div className="container-max">
        <p className="section-eyebrow">Service Flow</p>
        <h2 className="section-title">役務提供の流れ</h2>
        <p className="mt-4 text-[15px] text-[var(--muted)] max-w-[680px]">
          5ステップで、現状分析から定着化までを一気通貫で支援します
        </p>

        <div className="mt-16 relative">
          {/* Connector line */}
          <div className="hidden md:block absolute top-[60px] left-[10%] right-[10%] h-px bg-[var(--accent)]/40" />

          <ol className="relative grid grid-cols-2 md:grid-cols-5 gap-y-10 gap-x-4">
            {FLOW_STEPS.map((step, i) => {
              const Icon = STEP_ICONS[i];
              return (
                <li key={step.number} className="relative flex flex-col items-center text-center">
                  <span className="text-[12px] font-bold text-[var(--muted)] mb-3">
                    {step.number}
                  </span>
                  <span className="relative z-10 w-[120px] h-[120px] rounded-full bg-white border-2 border-[var(--accent)] flex items-center justify-center text-[var(--accent)]">
                    <Icon className="w-10 h-10" />
                  </span>
                  <h3 className="mt-5 text-[16px] font-bold text-[var(--ink)] leading-tight">
                    {step.title}
                    <br />
                    <span>{step.subtitle}</span>
                  </h3>
                  <p className="mt-2 text-[12px] text-[var(--muted)] leading-relaxed">
                    {step.description.map((d, j) => (
                      <span key={j} className="block">
                        {d}
                      </span>
                    ))}
                  </p>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
