import Image from "next/image";
import { CLIENT_LOGOS } from "@/lib/content";

export function LogoTicker() {
  const doubled = [...CLIENT_LOGOS, ...CLIENT_LOGOS];

  return (
    <div className="clients-ticker-wrap py-12 bg-white overflow-hidden">
      <p className="text-center text-[13px] text-[var(--muted)] mb-8">
        <span className="font-bold text-[var(--ink2)]">導入実績企業</span>
        <span className="mx-2 text-[var(--muted2)]">•</span>
        業種・規模を問わず全国の法人が導入中
      </p>
      <div className="relative w-full overflow-hidden">
        <div className="marquee items-center">
          {doubled.map((logo, i) => (
            <div
              key={`${logo.name}-${i}`}
              className="shrink-0 grayscale hover:grayscale-0 opacity-70 hover:opacity-100 transition-all flex items-center justify-center"
              style={{ width: 160, height: 60 }}
            >
              <Image
                src={logo.src}
                alt={logo.name}
                width={logo.w}
                height={logo.h}
                className="max-h-[44px] w-auto object-contain"
              />
            </div>
          ))}
        </div>
        {/* Edge fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white to-transparent" />
      </div>
    </div>
  );
}
