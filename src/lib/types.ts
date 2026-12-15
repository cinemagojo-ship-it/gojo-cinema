export type EnquiryStatus =
  | "New"
  | "Contacted"
  | "Confirmed"
  | "Completed"
  | "Cancelled";

export type ExperienceSlug =
  | "private-movie"
  | "birthday-celebration"
  | "kitty-party"
  | "private-dining"
  | "anniversary"
  | "private-parties";

export type GalleryCategory =
  | "Our Theatre"
  | "Movie Experiences"
  | "Birthday Celebrations"
  | "Kitty Parties"
  | "Food & Dining"
  | "Special Celebrations";

export interface ExperienceFAQ {
  question: string;
  answer: string;
}

export interface ExperienceItem {
  slug: ExperienceSlug;
  title: string;
  bookingLabel: string;
  tagline: string;
  shortDescription: string;
  heroTitle: string;
  detailedDescription: string[];
  heroImage: string;
  cardImage: string;
  galleryImages: { src: string; alt: string; caption: string }[];
  highlights: { title: string; detail: string }[];
  customisationOptions: string[];
  idealFor: string;
  suggestedDuration: string;
  faqs: ExperienceFAQ[];
  seoTitle: string;
  seoDescription: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  imageUrl: string;
  alt: string;
  featured?: boolean;
  createdAt: string;
}

export interface TestimonialItem {
  id: string;
  guestName: string;
  occasion: string;
  quote: string;
  isPlaceholder: boolean;
  createdAt: string;
}

export interface ContactInfo {
  phone: string;
  whatsappNumber: string;
  address: string;
  email: string;
  instagramUrl: string;
  facebookUrl: string;
  hours: string;
  cityRegion: string;
}

export interface BookingEnquiry {
  id: string;
  referenceCode: string;
  fullName: string;
  mobileNumber: string;
  emailAddress: string;
  experience: string;
  preferredSpace?: string;
  preferredDate: string;
  preferredTime: string;
  numberOfGuests: number;
  specialRequirements: string;
  status: EnquiryStatus;
  notes: string;
  emailNotificationStatus: "sent" | "skipped_unconfigured" | "failed";
  createdAt: string;
  updatedAt: string;
}

export interface SiteDatabase {
  experiences: ExperienceItem[];
  gallery: GalleryItem[];
  testimonials: TestimonialItem[];
  contact: ContactInfo;
  enquiries: BookingEnquiry[];
}
