import Link from "next/link";
import {
  ArrowRightIcon,
  CodeIcon,
  LinkIcon,
  RocketIcon,
  SettingsIcon,
  TargetIcon,
  UploadIcon,
  UsersIcon,
} from "@/components/icons";

const TRAINING_ICONS = [CodeIcon, LinkIcon, UploadIcon, UsersIcon];
const CONSULTING_ICONS = [TargetIcon, UsersIcon, SettingsIcon, RocketIcon];

export function Services() {
  return (
    <section id="services" className="sec bg-[var(--bg2)]">
      <div className="container-max">
        <p className="section-eyebrow">Services</p>
        <h2 className="section-title">2つのプログラム</h2>
        <p className="mt-4 text-[15px] text-[var(--muted)] max-w-[680px] leading-[1.9]">
          「社員に使えるようにしたい」なら{" "}
          <strong className="text-[var(--ink)] font-bold">研修</strong>
          、「業務を自動化したい」なら{" "}
          <strong className="text-[var(--ink)] font-bold">コンサルティング</strong>
          。貴社の課題に合わせて組み合わせ可能です。
        </p>

        <div className="mt-12 grid lg:grid-cols-2 gap-6 lg:gap-8">
          {/* TRAINING (light) */}
          <article className="bg-white rounded-3xl p-8 md:p-10 border border-[var(--border)] shadow-[var(--shadow-md)]">
            <div className="flex items-center gap-3">
              <span className="text-[28px] font-black text-[var(--accent)] tracking-tight leading-none">
                01
              </span>
              <div className="flex flex-col leading-tight">
                <span className="text-[11px] font-bold tracking-[0.18em] text-[var(--accent)]">
                  TRAINING
                </span>
                <span className="text-[12px] text-[var(--muted)]">
                  社員リテラシー育成
                </span>
              </div>
            </div>
            <h3 className="mt-5 text-[26px] md:text-[30px] font-black tracking-tight text-[var(--ink)]">
              Claude Code 研修プログラム
            </h3>
            <p className="mt-4 text-[14px] leading-[1.9] text-[var(--ink2)]">
              <span className="text-[var(--accent)] font-bold">
                社員にClaude Codeリテラシーをインストール
              </span>
              したい企業向け。現場が自分で使いこなせる状態に。
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3">
              {[
                { title: "インストール〜基本操作", subtitle: "CLI/GUI環境構築" },
                { title: "MCP / 外部ツール連携", subtitle: "Slack/Notion/Gmail等" },
                { title: "業務別ロードマップ", subtitle: "自部署への実装設計" },
                { title: "ハンズオン集合研修", subtitle: "現場社員向け実践" },
              ].map((f, i) => {
                const Icon = TRAINING_ICONS[i];
                return (
                  <div
                    key={f.title}
                    className="flex items-start gap-3 rounded-xl border border-[var(--border)] bg-white p-3.5"
                  >
                    <span className="shrink-0 w-8 h-8 rounded-lg bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center">
                      <Icon className="w-4 h-4" />
                    </span>
                    <div className="leading-tight">
                      <p className="text-[13px] font-bold text-[var(--ink)]">
                        {f.title}
                      </p>
                      <p className="mt-1 text-[11px] text-[var(--muted)]">
                        {f.subtitle}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 rounded-xl bg-[var(--bg3)] border border-[var(--border)] px-4 py-4">
              <div className="flex items-center justify-around gap-2 text-center">
                {["環境構築・基礎", "業務への実装", "MCP / CLI応用", "ロードマップ化"].map(
                  (s, i) => (
                    <div key={s} className="flex items-center gap-2">
                      <div className="leading-tight">
                        <p className="text-[10px] font-bold tracking-wider text-[var(--accent)]">
                          M{i + 1}
                        </p>
                        <p className="text-[12px] font-bold text-[var(--ink)]">
                          {s}
                        </p>
                      </div>
                      {i < 3 && (
                        <ArrowRightIcon className="w-3 h-3 text-[var(--muted2)]" />
                      )}
                    </div>
                  )
                )}
              </div>
            </div>

            <Link
              href="#contact"
              className="mt-6 w-full inline-flex items-center justify-center h-12 rounded-full bg-[var(--ink)] text-white font-bold text-[14px] hover:bg-[var(--ink2)] transition-colors"
            >
              研修について相談する →
            </Link>
          </article>

          {/* CONSULTING (dark) */}
          <article className="bg-[var(--ink)] rounded-3xl p-8 md:p-10 text-white shadow-[var(--shadow-lg)]">
            <div className="flex items-center gap-3">
              <span className="text-[28px] font-black text-[var(--accent-light)] tracking-tight leading-none">
                02
              </span>
              <div className="flex flex-col leading-tight">
                <span className="text-[11px] font-bold tracking-[0.18em] text-[var(--accent-light)]">
                  CONSULTING
                </span>
                <span className="text-[12px] text-white/70">業務効率化・自動化</span>
              </div>
            </div>
            <h3 className="mt-5 text-[26px] md:text-[30px] font-black tracking-tight">
              Claude Code コンサルティング
            </h3>
            <p className="mt-4 text-[14px] leading-[1.9] text-white/85">
              <span className="text-[var(--accent-light)] font-bold">
                専任AIコンサルタントを起用
              </span>
              して社内業務を効率化・自動化したい企業向け。マンツーマン伴走。
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3">
              {[
                { title: "専任コンサルタント派遣", subtitle: "マンツーマン伴走" },
                { title: "貴社のAI人材化", subtitle: "組織に入り込み支援" },
                { title: "業務フロー設計", subtitle: "自動化の実装まで" },
                { title: "定着・自走化", subtitle: "ナレッジ移管" },
              ].map((f, i) => {
                const Icon = CONSULTING_ICONS[i];
                return (
                  <div
                    key={f.title}
                    className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/5 p-3.5"
                  >
                    <span className="shrink-0 w-8 h-8 rounded-lg bg-[var(--accent)]/15 text-[var(--accent-light)] flex items-center justify-center">
                      <Icon className="w-4 h-4" />
                    </span>
                    <div className="leading-tight">
                      <p className="text-[13px] font-bold">{f.title}</p>
                      <p className="mt-1 text-[11px] text-white/60">{f.subtitle}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-6 rounded-xl bg-white/5 border border-white/10 px-4 py-4">
              <div className="flex items-center justify-around gap-2">
                {[
                  { m: "M1-2", t: "ジョイン・棚卸し" },
                  { m: "M3-4", t: "フロー構築" },
                  { m: "M5-6", t: "AI人材化完了" },
                ].map((s, i) => (
                  <div key={s.m} className="flex items-center gap-2">
                    <div className="leading-tight">
                      <p className="text-[10px] font-bold tracking-wider text-[var(--accent-light)]">
                        {s.m}
                      </p>
                      <p className="text-[12px] font-bold">{s.t}</p>
                    </div>
                    {i < 2 && <ArrowRightIcon className="w-3 h-3 text-white/40" />}
                  </div>
                ))}
              </div>
            </div>

            <Link
              href="#contact"
              className="mt-6 w-full inline-flex items-center justify-center h-12 rounded-full bg-[var(--accent)] text-white font-bold text-[14px] hover:bg-[var(--accent2)] transition-colors"
            >
              コンサルティングについて相談する →
            </Link>
          </article>
        </div>
      </div>
    </section>
  );
}
