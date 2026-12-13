export type CategorySlug =
  | "india"
  | "world"
  | "politics"
  | "business"
  | "technology"
  | "sports"
  | "entertainment"
  | "education"
  | "crime"
  | "health";

export interface Category {
  id: string;
  name: string;
  slug: CategorySlug;
  href: string;
}

export interface Author {
  id: string;
  name: string;
  role?: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  category: CategorySlug;
  categoryLabel: string;
  imageUrl: string;
  imageAlt: string;
  publishedAt: string;
  author?: Author;
  isFeatured?: boolean;
  isBreaking?: boolean;
  readingTimeMinutes?: number;
}

export interface VideoItem {
  id: string;
  title: string;
  thumbnailUrl: string;
  duration: string;
  source: "youtube" | "instagram";
  embedUrl?: string;
  publishedAt: string;
}

export interface PhotoStory {
  id: string;
  title: string;
  imageUrl: string;
  imageAlt: string;
  photoCount: number;
  publishedAt: string;
}

export interface BreakingItem {
  id: string;
  text: string;
  href: string;
}

export interface NavItem {
  label: string;
  href: string;
}
