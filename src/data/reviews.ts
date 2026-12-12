export interface GoogleReview {
  id: string;
  authorName: string;
  rating: number;
  relativeTime: string;
  text: string;
  /** Set to true only for genuine reviews retrieved from the official Google Business Profile */
  verified: boolean;
}

/**
 * Genuine customer reviews from Google Business Profile.
 * Never add fabricated or unverified reviews.
 */
export const googleReviews: GoogleReview[] = [];

export function getVerifiedReviews(): GoogleReview[] {
  return googleReviews.filter((review) => review.verified);
}
