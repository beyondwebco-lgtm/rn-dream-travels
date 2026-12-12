"use client";

import { ExternalLink, MessageSquarePlus, Star } from "lucide-react";
import { businessConfig } from "@/data/business";
import { getVerifiedReviews, type GoogleReview } from "@/data/reviews";

interface ReviewsSectionProps {
  reviews?: GoogleReview[];
}

function ReviewCard({ review }: { review: GoogleReview }) {
  return (
    <article className="w-[300px] shrink-0 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:w-[340px]">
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

      <p className="mt-4 line-clamp-4 text-sm leading-relaxed text-slate-700">
        &ldquo;{review.text}&rdquo;
      </p>

      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3">
        <span className="font-heading text-sm font-bold text-[#081426]">
          {review.authorName}
        </span>
        <span className="text-xs text-slate-500">{review.relativeTime}</span>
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
              Customer Feedback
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
                  <span>Write a Review</span>
                </a>
              )}
            </div>
          )}
        </div>
      </div>

      {verifiedReviews.length > 0 && (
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
      )}
    </section>
  );
}
