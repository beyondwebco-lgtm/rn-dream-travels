import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  currentPage: string;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  currentPage,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-[#081426] py-14 text-white sm:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(37,99,235,0.22),transparent_55%)]"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-4">
          <ol className="flex items-center gap-2 text-xs font-medium text-slate-300">
            <li>
              <Link href="/" className="hover:text-[#D4AF37]">
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="h-3.5 w-3.5 text-slate-500" />
            </li>
            <li className="text-[#D4AF37]" aria-current="page">
              {currentPage}
            </li>
          </ol>
        </nav>

        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
          {eyebrow}
        </p>
        <h1 className="mt-2 max-w-3xl font-heading text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
          {description}
        </p>
      </div>
    </section>
  );
}
