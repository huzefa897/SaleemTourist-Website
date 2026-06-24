import reviewsData from "@/data/reviews.json";

export interface Review {
  name: string;
  rating: number;
  text: string;
  route: string;
}

export const reviews: Review[] = reviewsData;
