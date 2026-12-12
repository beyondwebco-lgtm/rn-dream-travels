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
        className={`relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-[1.03] ${
          isLightText
            ? "border-[#D4AF37]/40 bg-[#0F213D] text-[#D4AF37]"
            : "border-[#081426]/15 bg-[#081426] text-[#D4AF37]"
        }`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 36 36"
          fill="none"
          className="h-6 w-6"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M6 25.5C10.5 18 16.5 13 28.5 10.5"
            stroke="#D4AF37"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M9.5 27C15 21.5 20.5 18 29.5 16.5"
            stroke="#FFFFFF"
            strokeOpacity="0.85"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="27.5" cy="10.5" r="2.2" fill="#D4AF37" />
        </svg>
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
