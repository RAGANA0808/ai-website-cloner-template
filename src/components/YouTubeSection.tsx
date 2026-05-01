import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  PlayIcon,
} from "@/components/icons";
import { YOUTUBE_VIDEOS } from "@/lib/content";

export function YouTubeSection() {
  return (
    <section className="sec bg-[var(--bg2)]">
      <div className="container-max">
        <p className="section-eyebrow">Youtube</p>
        <h2 className="section-title">チャエンのAI研究所</h2>
        <p className="mt-3 text-[14px] text-[var(--muted)]">
          <Link
            href="https://www.youtube.com/@chaen-ai-lab"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--accent)] hover:underline font-bold"
          >
            @chaen-ai-lab ↗
          </Link>
        </p>

        <div className="mt-8 flex justify-end gap-2">
          <button
            type="button"
            aria-label="前へ"
            className="w-10 h-10 rounded-full border border-[var(--border2)] flex items-center justify-center hover:bg-white transition-colors"
          >
            <ArrowLeftIcon className="w-4 h-4" />
          </button>
          <button
            type="button"
            aria-label="次へ"
            className="w-10 h-10 rounded-full border border-[var(--border2)] flex items-center justify-center hover:bg-white transition-colors"
          >
            <ArrowRightIcon className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-6 flex gap-5 overflow-x-auto no-scrollbar -mx-6 px-6 pb-2 snap-x">
          {YOUTUBE_VIDEOS.map((v) => (
            <Link
              key={v.id}
              href={`https://www.youtube.com/watch?v=${v.id}`}
              target="_blank"
              rel="noopener noreferrer"
              className="snap-start shrink-0 w-[280px] md:w-[300px] rounded-2xl bg-white border border-[var(--border)] overflow-hidden hover:shadow-[var(--shadow-md)] transition-shadow group"
            >
              <div className="relative aspect-video bg-black overflow-hidden">
                <Image
                  src={`/images/youtube/${v.id}.jpg`}
                  alt={v.title}
                  fill
                  sizes="300px"
                  className="object-cover group-hover:scale-105 transition-transform"
                />
                <span className="absolute bottom-2 right-2 px-2 py-0.5 rounded bg-black/80 text-white text-[11px] font-bold">
                  {v.duration}
                </span>
              </div>
              <div className="p-4">
                <h3 className="text-[13px] font-bold leading-snug text-[var(--ink)] line-clamp-3 min-h-[60px]">
                  {v.title}
                </h3>
                <div className="mt-3 flex items-center gap-1.5 text-[11px] text-[var(--muted)] font-medium">
                  <PlayIcon className="w-3 h-3 text-[#ff0000]" />
                  <span>YouTube • 長尺</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Link
            href="https://www.youtube.com/@chaen-ai-lab"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-[14px] font-bold text-[var(--accent)] hover:underline"
          >
            <PlayIcon className="w-3.5 h-3.5" />
            チャンネルをもっと見る @chaen-ai-lab
          </Link>
        </div>
      </div>
    </section>
  );
}
