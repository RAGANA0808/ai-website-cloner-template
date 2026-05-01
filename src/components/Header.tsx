import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/icons";
import { NAV_LINKS } from "@/lib/content";

export function Header() {
  return (
    <nav className="fixed top-0 inset-x-0 z-[100] h-16 backdrop-blur-[20px] saturate-[1.8] bg-white/[0.92] border-b border-[var(--border)] shadow-[0_1px_2px_rgba(0,0,0,0.04),0_1px_3px_rgba(0,0,0,0.06)] transition-all">
      <div className="container-max h-full flex items-center justify-between gap-6">
        <Link href="/" className="flex items-center gap-3 shrink-0">
          <Image
            src="/digirise-logo.png"
            alt="DigiRise"
            width={90}
            height={30}
            className="h-[18px] w-auto"
            priority
          />
          <span className="hidden md:inline-block w-px h-5 bg-[var(--border2)]" />
          <span className="hidden md:flex items-center gap-2">
            <Image
              src="/claude-logo.png"
              alt=""
              width={28}
              height={28}
              className="h-7 w-7"
              priority
            />
            <span className="text-[15px] font-bold text-[var(--ink)] tracking-tight">
              Claude Code 法人導入支援
            </span>
          </span>
        </Link>

        <ul className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-[14px] font-medium text-[var(--ink2)] hover:text-[var(--accent)] transition-colors"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <Link
          href="#contact"
          className="inline-flex items-center gap-2 h-10 px-5 rounded-full bg-[var(--ink)] text-white text-[13px] font-bold hover:bg-[var(--ink2)] transition-colors"
        >
          資料請求・お問い合わせ
          <ArrowRightIcon className="w-3.5 h-3.5" />
        </Link>
      </div>
    </nav>
  );
}
