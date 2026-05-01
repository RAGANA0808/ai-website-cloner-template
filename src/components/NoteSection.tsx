import Image from "next/image";
import Link from "next/link";
import { ArrowLeftIcon, ArrowRightIcon, NoteIcon } from "@/components/icons";
import { NOTE_ARTICLES } from "@/lib/content";

export function NoteSection() {
  return (
    <section id="media" className="sec bg-white">
      <div className="container-max">
        <p className="section-eyebrow">Note</p>
        <h2 className="section-title">チャエンのnote</h2>
        <p className="mt-3 text-[14px] text-[var(--muted)]">
          <Link
            href="https://note.com/chaen_channel"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--accent)] hover:underline font-bold"
          >
            note.com/chaen_channel ↗
          </Link>
        </p>

        <div className="mt-8 flex justify-end gap-2">
          <button
            type="button"
            aria-label="前へ"
            className="w-10 h-10 rounded-full border border-[var(--border2)] flex items-center justify-center hover:bg-[var(--bg2)] transition-colors"
          >
            <ArrowLeftIcon className="w-4 h-4" />
          </button>
          <button
            type="button"
            aria-label="次へ"
            className="w-10 h-10 rounded-full border border-[var(--border2)] flex items-center justify-center hover:bg-[var(--bg2)] transition-colors"
          >
            <ArrowRightIcon className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-6 flex gap-5 overflow-x-auto no-scrollbar -mx-6 px-6 pb-2 snap-x">
          {NOTE_ARTICLES.map((a, i) => (
            <Link
              key={a.href + i}
              href={a.href}
              target="_blank"
              rel="noopener noreferrer"
              className="snap-start shrink-0 w-[280px] md:w-[300px] rounded-2xl bg-white border border-[var(--border)] overflow-hidden hover:shadow-[var(--shadow-md)] transition-shadow"
            >
              <div className="relative aspect-video bg-[var(--bg2)]">
                <Image
                  src={a.thumb}
                  alt={a.title}
                  fill
                  sizes="300px"
                  className="object-cover"
                />
              </div>
              <div className="p-4">
                <h3 className="text-[13px] font-bold leading-snug text-[var(--ink)] line-clamp-3 min-h-[60px]">
                  {a.title}
                </h3>
                <div className="mt-3 flex items-center gap-1.5">
                  <NoteIcon className="w-4 h-4" />
                  <span className="text-[11px] text-[var(--muted)] font-medium">
                    note
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
