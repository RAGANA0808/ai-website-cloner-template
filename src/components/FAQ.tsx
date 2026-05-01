"use client";

import { useState } from "react";
import { PlusIcon } from "@/components/icons";
import { FAQS } from "@/lib/content";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="sec bg-white">
      <div className="container-max max-w-[920px]">
        <p className="section-eyebrow">FAQ</p>
        <h2 className="section-title">よくあるご質問</h2>

        <div className="mt-10 divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {FAQS.map((f, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={i}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-6 py-6 text-left hover:opacity-80 transition-opacity"
                >
                  <span className="text-[15px] md:text-[16px] font-bold text-[var(--ink)]">
                    {f.q}
                  </span>
                  <span
                    className={`shrink-0 w-8 h-8 rounded-full border border-[var(--border)] flex items-center justify-center transition-transform ${
                      isOpen ? "rotate-45 bg-[var(--accent)] border-[var(--accent)] text-white" : "text-[var(--ink)]"
                    }`}
                  >
                    <PlusIcon className="w-4 h-4" />
                  </span>
                </button>
                <div
                  className={`grid transition-all duration-300 ${
                    isOpen ? "grid-rows-[1fr] opacity-100 pb-6" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="text-[14px] leading-[1.9] text-[var(--ink2)] pr-12">
                      {f.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
