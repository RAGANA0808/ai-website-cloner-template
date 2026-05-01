import Image from "next/image";
import Link from "next/link";

const FOOTER_LINKS = [
  { label: "サービス", href: "#services" },
  { label: "講演実績", href: "#lectures" },
  { label: "自動化事例", href: "#usecases" },
  { label: "ブログ", href: "#blog-teaser" },
  { label: "FAQ", href: "#faq" },
  { label: "お問い合わせ", href: "#contact" },
];

export function Footer() {
  return (
    <footer className="bg-white border-t border-[var(--border)] py-8">
      <div className="container-max flex flex-wrap items-center justify-between gap-y-4 gap-x-6">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/digirise-logo.png"
            alt="DigiRise"
            width={90}
            height={30}
            className="h-[18px] w-auto"
          />
          <span className="hidden md:inline-block w-px h-5 bg-[var(--border2)]" />
          <span className="hidden md:flex items-center gap-2">
            <Image
              src="/claude-logo.png"
              alt=""
              width={28}
              height={28}
              className="h-7 w-7"
            />
            <span className="text-[14px] font-bold text-[var(--ink)]">
              Claude Code 法人導入支援
            </span>
          </span>
        </Link>

        <ul className="flex flex-wrap items-center gap-6">
          {FOOTER_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-[13px] text-[var(--muted)] hover:text-[var(--accent)] transition-colors"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <p className="text-[12px] text-[var(--muted)]">© 2026 DigiRise, Inc.</p>
      </div>
    </footer>
  );
}
