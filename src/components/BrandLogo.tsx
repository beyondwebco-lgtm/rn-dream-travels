import Link from "next/link";
import { businessConfig } from "@/data/business";

interface BrandLogoProps {
  variant?: "light" | "dark";
  href?: string;
}

export function BrandLogo({ variant = "light", href = "/" }: BrandLogoProps) {
  const isLightText = variant === "light";

  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-3 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
      aria-label={`${businessConfig.name} — Home`}
    >
      <span
        className={`relative flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white p-0.5 shadow-sm transition-transform duration-300 group-hover:scale-[1.04] ${
          isLightText
            ? "ring-2 ring-[#D4AF37]/60"
            : "ring-1 ring-[#081426]/20"
        }`}
      >
        <img
          src="/images/logo.webp"
          alt={`${businessConfig.name} official logo`}
          width={44}
          height={44}
          decoding="async"
          className="h-full w-full rounded-full object-contain"
        />
      </span>
      <span className="flex flex-col leading-tight">
        <span
          className={`font-heading text-base font-bold tracking-tight whitespace-nowrap sm:text-lg ${
            isLightText ? "text-white" : "text-[#081426]"
          }`}
        >
          {businessConfig.name}
        </span>
        <span
          className={`text-[10px] font-medium uppercase tracking-[0.18em] whitespace-nowrap ${
            isLightText ? "text-[#D4AF37]/90" : "text-slate-600"
          }`}
        >
          Bengaluru &bull; Since {businessConfig.establishedYear}
        </span>
      </span>
    </Link>
  );
}
