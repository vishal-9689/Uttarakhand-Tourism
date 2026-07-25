export type DestinationCategory =
  | "Pilgrimage"
  | "Adventure"
  | "Nature"
  | "Wildlife"
  | "Family";

export interface Destination {
  slug: string;
  name: string;
  image: string;
  category: DestinationCategory[];
  elevation: string;
  description: string;
  bestTime: string;
  rating: number;
}

export interface TourPackage {
  slug: string;
  name: string;
  image: string;
  duration: string;
  price: number;
  originalPrice?: number;
  destinations: string[];
  hotelRating: number;
  vehicle: string;
  meals: string;
  rating: number;
  reviews: number;
  tags: ("Budget" | "Family" | "Couple" | "Pilgrimage" | "Adventure")[];
}

export interface Vehicle {
  slug: string;
  name: string;
  image: string;
  passengers: number;
  luggage: number;
  ac: boolean;
  pricePerDay: number;
  tag?: string;
}

export interface Testimonial {
  name: string;
  location: string;
  photo: string;
  rating: number;
  journey: string;
  review: string;
}

export interface GalleryItem {
  id: string;
  type: "image" | "video";
  src: string;
  caption: string;
  span?: "row-span-2" | "col-span-2";
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface ItineraryDay {
  day: number;
  title: string;
  location: string;
  hotel: string;
  activities: string[];
  meals: string;
  distance: string;
}
