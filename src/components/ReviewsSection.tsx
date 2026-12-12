"use client";

import { ExternalLink, MessageSquarePlus, ShieldCheck, Star } from "lucide-react";
import { businessConfig } from "@/data/business";
import { getVerifiedReviews, type GoogleReview } from "@/data/reviews";

interface ReviewsSectionProps {
  reviews?: GoogleReview[];
}

function ReviewCard({ review }: { review: GoogleReview }) {
  return (
    <article className="flex w-full max-w-[360px] shrink-0 flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-[#D4AF37]/60 hover:shadow-md sm:w-[340px]">
      <div>
        <div className="flex items-center justify-between gap-2">
          <div
            className="flex items-center gap-1"
            aria-label={`${review.rating} out of 5 stars`}
          >
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`h-4 w-4 ${
                  i < review.rating
                    ? "fill-[#D4AF37] text-[#D4AF37]"
                    : "text-slate-200"
                }`}
                aria-hidden="true"
              />
            ))}
          </div>
          <span className="rounded-full bg-[#F5F7FA] px-2.5 py-1 text-[11px] font-semibold text-slate-600">
            Google Review
          </span>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-slate-700">
          &ldquo;{review.text}&rdquo;
        </p>
      </div>

      <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-100 pt-3">
        <div>
          <p className="font-heading text-sm font-bold text-[#081426]">
            {review.authorName}
          </p>
          <p className="text-[11px] text-slate-500">{review.relativeTime}</p>
        </div>

        {review.sourceUrl && (
          <a
            href={review.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${review.authorName}'s review on Google Maps`}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:underline"
          >
            <span>Google</span>
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
}

export function ReviewsSection({ reviews }: ReviewsSectionProps) {
  const verifiedReviews = reviews ?? getVerifiedReviews();
  const gbp = businessConfig.contact.googleBusinessProfile;
  const hasGbpLink = gbp.verified && Boolean(gbp.profileUrl.trim());

  if (verifiedReviews.length === 0 && !hasGbpLink) {
    return null;
  }

  const useMarquee = verifiedReviews.length >= 3;

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="overflow-hidden bg-[#F5F7FA] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#2563EB]">
              Google Business Profile
            </p>
            <h2
              id="reviews-heading"
              className="mt-2 font-heading text-3xl font-extrabold tracking-tight text-[#081426] sm:text-4xl"
            >
              Google Customer Reviews
            </h2>
          </div>

          {hasGbpLink && (
            <div className="flex flex-wrap gap-3">
              <a
                href={gbp.reviewsUrl || gbp.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-[#081426] transition hover:border-[#2563EB] hover:text-[#2563EB]"
              >
                <span>View All Reviews</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>

              {gbp.writeReviewUrl && (
                <a
                  href={gbp.writeReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#081426] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#2563EB]"
                >
                  <MessageSquarePlus className="h-4 w-4" aria-hidden="true" />
                  <span>Post a Review</span>
                </a>
              )}
            </div>
          )}
        </div>
      </div>

      {verifiedReviews.length > 0 ? (
        useMarquee ? (
          <div className="marquee-wrapper mt-10 w-full overflow-hidden py-2">
            <div className="animate-marquee gap-6 px-4">
              {verifiedReviews.map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))}
              {verifiedReviews.map((review) => (
                <div key={`dup-${review.id}`} aria-hidden="true">
                  <ReviewCard review={review} />
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="mx-auto mt-10 max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-stretch gap-6">
              {verifiedReviews.map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))}

              {hasGbpLink && (
                <div className="flex min-w-[280px] flex-1 flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <div>
                    <div className="inline-flex items-center gap-2 rounded-full bg-[#F5F7FA] px-3 py-1 text-xs font-semibold text-[#2563EB]">
                      <ShieldCheck
                        className="h-3.5 w-3.5 text-[#D4AF37]"
                        aria-hidden="true"
                      />
                      <span>Verified Google Profile</span>
                    </div>
                    <h3 className="mt-3 font-heading text-lg font-bold text-[#081426]">
                      {businessConfig.name} would love your feedback.
                    </h3>
                    <p className="mt-1.5 text-sm text-slate-600">
                      Read more customer reviews or share your travel experience
                      on our Google Business Profile.
                    </p>
                  </div>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <a
                      href={gbp.writeReviewUrl || gbp.profileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#2563EB] px-5 py-2 text-xs font-semibold text-white transition hover:bg-[#1D4ED8]"
                    >
                      <MessageSquarePlus className="h-4 w-4" aria-hidden="true" />
                      <span>Post a Review</span>
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        )
      ) : (
        <div className="mx-auto mt-8 max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-9 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#F5F7FA] px-3.5 py-1 text-xs font-semibold text-[#2563EB]">
                <ShieldCheck
                  className="h-3.5 w-3.5 text-[#D4AF37]"
                  aria-hidden="true"
                />
                <span>Verified Google Business Profile</span>
              </div>
              <h3 className="mt-3 font-heading text-xl font-bold text-[#081426] sm:text-2xl">
                {businessConfig.name} would love your feedback.
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Read authentic customer experiences directly on our Google
                Business Profile or post a review about your recent journey with
                us.
              </p>
            </div>

            {hasGbpLink && (
              <div className="flex shrink-0 flex-wrap gap-3">
                <a
                  href={gbp.writeReviewUrl || gbp.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1D4ED8]"
                >
                  <MessageSquarePlus className="h-4 w-4" aria-hidden="true" />
                  <span>Post a Review on Google</span>
                </a>
                <a
                  href={gbp.reviewsUrl || gbp.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#081426] transition hover:border-[#2563EB] hover:text-[#2563EB]"
                >
                  <span>Open Google Profile</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
