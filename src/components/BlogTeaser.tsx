import Image from "next/image";
import Link from "next/link";
import { BLOG_POSTS } from "@/lib/content";

export function BlogTeaser() {
  return (
    <section id="blog-teaser" className="sec bg-white">
      <div className="container-max">
        <div className="flex flex-wrap justify-between items-end gap-4">
          <div>
            <p className="section-eyebrow">Blog</p>
            <h2 className="section-title">導入の知見をブログで発信</h2>
            <p className="mt-4 text-[15px] text-[var(--muted)] max-w-[680px]">
              Claude Code の法人導入・業務自動化に関する実践ノウハウ、導入事例、ツール比較などを継続的にお届けします。
            </p>
          </div>
          <Link
            href="#"
            className="inline-flex items-center justify-center h-11 px-6 rounded-full border border-[var(--border2)] text-[14px] font-bold text-[var(--ink)] hover:bg-[var(--bg2)] transition-colors"
          >
            ブログをすべて見る →
          </Link>
        </div>

        <div className="mt-10 grid md:grid-cols-3 gap-6">
          {BLOG_POSTS.map((p) => (
            <article
              key={p.title}
              className="rounded-2xl border border-[var(--border)] overflow-hidden bg-white hover:shadow-[var(--shadow-md)] transition-shadow"
            >
              <div className="relative aspect-[16/9] bg-[var(--bg2)]">
                <Image
                  src={p.thumb}
                  alt={p.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-3">
                  {p.tags.map((t) => (
                    <span
                      key={t}
                      className="px-2.5 py-1 rounded-md bg-[var(--accent-soft)] text-[var(--accent2)] text-[11px] font-bold"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <h3 className="text-[15px] font-bold leading-snug text-[var(--ink)]">
                  {p.title}
                </h3>
                <p className="mt-4 text-[12px] text-[var(--muted)]">{p.date}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
