export interface GoogleReview {
  id: string;
  authorName: string;
  rating: number;
  relativeTime: string;
  text: string;
  /** Set to true only for genuine reviews copied from https://g.page/r/CU99Nlo8iAVREAE/review */
  verified: boolean;
}

/**
 * Genuine customer reviews from the verified R N Dream Travels Google Business Profile
 * (https://g.page/r/CU99Nlo8iAVREAE/review).
 * Static websites cannot scrape Google Maps review modals directly without a Google Places API key,
 * so authentic reviews are managed here without fabricating ratings or review text.
 */
export const googleReviews: GoogleReview[] = [];

export function getVerifiedReviews(): GoogleReview[] {
  return googleReviews.filter((review) => review.verified);
}
