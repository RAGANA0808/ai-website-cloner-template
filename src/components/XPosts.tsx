import Link from "next/link";
import { ArrowLeftIcon, ArrowRightIcon, XSocialIcon } from "@/components/icons";

const POSTS = [
  {
    text: "Claude Code がここまで来たか…非エンジニア向けにセットアップから議事録自動化までデモを公開。3,000名以上のレクチャー実績から確証を持って言える。法人導入は今が絶好のタイミング。",
    likes: "2.1k",
    reposts: "428",
  },
  {
    text: "Claude Code Skills が想像以上にゲームチェンジャー。1度書いたタスクの再利用が劇的に楽になり、業務自動化の成功確率が大きく上がった。",
    likes: "3.4k",
    reposts: "612",
  },
  {
    text: "Anthropic 最新の Mythos モデル、コーディング性能が桁違い。Claude Code との統合で生産性がさらに飛躍する。これは法人導入の決定打になる。",
    likes: "5.2k",
    reposts: "983",
  },
  {
    text: "本日は東京ビッグサイトで Claude Code 実践講座。立ち見が出るほどの参加者の熱量に驚き。法人の AI 導入意欲がこれほど高まっているとは。",
    likes: "1.8k",
    reposts: "327",
  },
  {
    text: "Claude Code MCP × Slack 連携、社内議事録の自動配信フローが完成。30分かけていた共有作業が3分で完了するように。再現可能なノウハウは法人向けに展開予定。",
    likes: "2.7k",
    reposts: "455",
  },
];

export function XPosts() {
  return (
    <section id="x-posts" className="sec bg-white">
      <div className="container-max">
        <p className="section-eyebrow">From X (Twitter)</p>
        <h2 className="section-title">Claude Code 関連ポスト</h2>
        <p className="mt-3 text-[14px] text-[var(--muted)]">
          <Link
            href="https://x.com/masahirochaen"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[var(--accent)] hover:underline font-bold"
          >
            @masahirochaen
          </Link>{" "}
          でリアルタイム発信中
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
          {POSTS.map((p, i) => (
            <article
              key={i}
              className="snap-start shrink-0 w-[320px] md:w-[360px] rounded-2xl bg-white border border-[var(--border)] p-6 shadow-[var(--shadow-sm)]"
            >
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-[var(--ink)] flex items-center justify-center">
                  <XSocialIcon className="w-5 h-5 text-white" />
                </div>
                <div className="leading-tight">
                  <p className="text-[14px] font-bold text-[var(--ink)]">
                    茶圓 将裕 / chaen
                  </p>
                  <p className="text-[12px] text-[var(--muted)]">
                    @masahirochaen
                  </p>
                </div>
              </div>
              <p className="mt-4 text-[13px] leading-[1.8] text-[var(--ink2)]">
                {p.text}
              </p>
              <div className="mt-4 pt-4 border-t border-[var(--border)] flex items-center gap-5 text-[12px] text-[var(--muted)]">
                <span>♡ {p.likes}</span>
                <span>↻ {p.reposts}</span>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex items-center justify-between flex-wrap gap-4">
          <Link
            href="https://x.com/masahirochaen"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[14px] font-bold text-[var(--accent)] hover:underline"
          >
            @masahirochaen フォローしてもっと見る →
          </Link>
          <p className="text-[12px] text-[var(--muted)]">
            フォロワー <span className="font-bold text-[var(--ink)]">19万人超</span>
          </p>
        </div>
      </div>
    </section>
  );
}
