import { ShieldCheck } from "lucide-react";
import { businessConfig } from "@/data/business";

export function BusinessTrustSection() {
  return (
    <section
      aria-labelledby="business-registration-heading"
      className="bg-[#081426] py-14 text-white sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-[#D4AF37]/30 bg-white/5 p-7 backdrop-blur-sm md:flex-row md:items-center md:p-9">
          <div className="flex items-start gap-4">
            <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#D4AF37]/15 text-[#D4AF37] ring-1 ring-[#D4AF37]/40">
              <ShieldCheck className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF37]">
                Udyam Registered Enterprise
              </p>
              <h2
                id="business-registration-heading"
                className="mt-1 font-heading text-xl font-bold text-white sm:text-2xl"
              >
                {businessConfig.name}
              </h2>
              <p className="mt-1 text-sm text-slate-300">
                {businessConfig.businessType} &bull; {businessConfig.category}
              </p>
            </div>
          </div>

          <div className="grid w-full grid-cols-1 gap-4 border-t border-white/10 pt-4 sm:grid-cols-2 md:w-auto md:border-l md:border-t-0 md:pl-8 md:pt-0">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Registration Number
              </p>
              <p className="mt-1 font-heading text-base font-bold tracking-wide text-white">
                {businessConfig.udyamRegistrationNumber}
              </p>
            </div>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Established Since
              </p>
              <p className="mt-1 font-heading text-base font-bold text-[#D4AF37]">
                {businessConfig.establishedYear}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
