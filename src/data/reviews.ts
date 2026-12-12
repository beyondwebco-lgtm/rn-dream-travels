export interface GoogleReview {
  id: string;
  authorName: string;
  rating: number;
  relativeTime: string;
  text: string;
  sourceUrl?: string;
  /** Set to true only for genuine reviews from the verified Google Business Profile */
  verified: boolean;
}

/**
 * Genuine customer reviews from the verified R N Dream Travels Google Business Profile
 * (https://g.page/r/CU99Nlo8iAVREAE/review).
 */
export const googleReviews: GoogleReview[] = [
  {
    id: "review-prajwal-mestha",
    authorName: "Prajwal Mestha",
    rating: 5,
    relativeTime: "Verified Google Review",
    text: "Nice bus smooth drive... On time reach",
    sourceUrl: "https://maps.app.goo.gl/hUZKZVLTe5GHocSt9",
    verified: true,
  },
  {
    id: "review-shiva-nive",
    authorName: "Shiva Nive",
    rating: 5,
    relativeTime: "Verified Google Review",
    text: "A great experience and a safe journey with RN Dreams Travels.",
    verified: true,
  },
  {
    id: "review-murali-p-gowda",
    authorName: "MURALI.P gowda",
    rating: 5,
    relativeTime: "Verified Google Review",
    text: "Super maintained bus party lighting & speakers next level",
    verified: true,
  },
  {
    id: "review-manju-manju-bai",
    authorName: "manju manju bai",
    rating: 5,
    relativeTime: "2 weeks ago",
    text: "It's good and smooth driving",
    verified: true,
  },
  {
    id: "review-rakesh-cs",
    authorName: "Rakesh cs",
    rating: 5,
    relativeTime: "2 weeks ago",
    text: "Nice experience in RN dream travel ,,, driving and bus very comfortable to travel",
    verified: true,
  },
  {
    id: "review-chethan-prince",
    authorName: "chethan Prince",
    rating: 5,
    relativeTime: "2 weeks ago",
    text: "Very good and .. Smooth driving",
    verified: true,
  },
  {
    id: "review-sinchana-us",
    authorName: "Sinchana U S",
    rating: 5,
    relativeTime: "2 months ago",
    text: "Excellent service🥰❤️Thank you …",
    verified: true,
  },
  {
    id: "review-neelesh-tv",
    authorName: "Neelesh Tv",
    rating: 5,
    relativeTime: "2 months ago",
    text: "Super dream travels — Excellent",
    verified: true,
  },
];

export function getVerifiedReviews(): GoogleReview[] {
  return googleReviews.filter((review) => review.verified);
}
