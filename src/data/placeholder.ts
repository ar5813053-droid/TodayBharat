/**
 * PLACEHOLDER CONTENT — Phase 1 only
 * These items are fictional placeholders for UI development.
 * They are not real news and must never be presented as actual reporting.
 * Replace with live Supabase data in a later phase.
 */

import type {
  BreakingItem,
  Category,
  NewsArticle,
  PhotoStory,
  VideoItem,
} from "@/types";

export const SITE_NAME = "TodayBharat";
export const SITE_TAGLINE = "News that matters to Bharat";
export const SITE_DESCRIPTION =
  "TodayBharat is a modern digital news portal covering India, world affairs, politics, business, technology, sports and more.";

export const CATEGORIES: Category[] = [
  { id: "1", name: "India", slug: "india", href: "/category/india" },
  { id: "2", name: "World", slug: "world", href: "/category/world" },
  { id: "3", name: "Politics", slug: "politics", href: "/category/politics" },
  { id: "4", name: "Business", slug: "business", href: "/category/business" },
  {
    id: "5",
    name: "Technology",
    slug: "technology",
    href: "/category/technology",
  },
  { id: "6", name: "Sports", slug: "sports", href: "/category/sports" },
  {
    id: "7",
    name: "Entertainment",
    slug: "entertainment",
    href: "/category/entertainment",
  },
  {
    id: "8",
    name: "Education",
    slug: "education",
    href: "/category/education",
  },
  { id: "9", name: "Crime", slug: "crime", href: "/category/crime" },
  { id: "10", name: "Health", slug: "health", href: "/category/health" },
];

export const MAIN_NAV = [
  { label: "Home", href: "/" },
  { label: "Latest", href: "/latest-news" },
  { label: "India", href: "/category/india" },
  { label: "World", href: "/category/world" },
  { label: "Politics", href: "/category/politics" },
  { label: "Business", href: "/category/business" },
  { label: "Technology", href: "/category/technology" },
  { label: "Sports", href: "/category/sports" },
  { label: "Entertainment", href: "/category/entertainment" },
  { label: "Videos", href: "/videos" },
  { label: "Photos", href: "/photos" },
];

export const BREAKING_ITEMS: BreakingItem[] = [
  {
    id: "b1",
    text: "[PLACEHOLDER] Market opens higher amid global cues — details to follow",
    href: "/latest-news",
  },
  {
    id: "b2",
    text: "[PLACEHOLDER] Weather advisory issued for coastal regions this week",
    href: "/category/india",
  },
  {
    id: "b3",
    text: "[PLACEHOLDER] Sports update: national team training camp schedule released",
    href: "/category/sports",
  },
];

const PLACEHOLDER_IMAGE =
  "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1200&q=80";

export const FEATURED_ARTICLE: NewsArticle = {
  id: "feat-1",
  title:
    "[PLACEHOLDER] National infrastructure push aims to accelerate regional connectivity projects",
  slug: "placeholder-infrastructure-connectivity",
  excerpt:
    "This is placeholder content for the homepage hero. Real reporting will replace this section once the editorial CMS is connected.",
  category: "india",
  categoryLabel: "India",
  imageUrl: PLACEHOLDER_IMAGE,
  imageAlt: "Placeholder image for featured story",
  publishedAt: "2026-12-13T08:00:00+05:30",
  author: { id: "a1", name: "Editorial Desk" },
  isFeatured: true,
  readingTimeMinutes: 4,
};

export const TOP_STORIES: NewsArticle[] = [
  {
    id: "ts-1",
    title: "[PLACEHOLDER] Policy briefing outlines priorities for the coming quarter",
    slug: "placeholder-policy-briefing",
    excerpt: "Placeholder summary for UI layout testing only.",
    category: "politics",
    categoryLabel: "Politics",
    imageUrl:
      "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?w=800&q=80",
    imageAlt: "Placeholder politics image",
    publishedAt: "2026-12-13T07:30:00+05:30",
    readingTimeMinutes: 3,
  },
  {
    id: "ts-2",
    title: "[PLACEHOLDER] Technology firms announce collaboration on open standards",
    slug: "placeholder-tech-collaboration",
    excerpt: "Placeholder summary for UI layout testing only.",
    category: "technology",
    categoryLabel: "Technology",
    imageUrl:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    imageAlt: "Placeholder technology image",
    publishedAt: "2026-12-13T06:45:00+05:30",
    readingTimeMinutes: 5,
  },
  {
    id: "ts-3",
    title: "[PLACEHOLDER] Markets watch key data releases expected this week",
    slug: "placeholder-markets-data",
    excerpt: "Placeholder summary for UI layout testing only.",
    category: "business",
    categoryLabel: "Business",
    imageUrl:
      "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=80",
    imageAlt: "Placeholder business image",
    publishedAt: "2026-12-13T06:00:00+05:30",
    readingTimeMinutes: 3,
  },
  {
    id: "ts-4",
    title: "[PLACEHOLDER] Regional sports championship fixtures confirmed",
    slug: "placeholder-sports-fixtures",
    excerpt: "Placeholder summary for UI layout testing only.",
    category: "sports",
    categoryLabel: "Sports",
    imageUrl:
      "https://images.unsplash.com/photo-1461896836934-ffe607ba6851?w=800&q=80",
    imageAlt: "Placeholder sports image",
    publishedAt: "2026-12-12T22:00:00+05:30",
    readingTimeMinutes: 2,
  },
];

export const LATEST_NEWS: NewsArticle[] = [
  {
    id: "ln-1",
    title: "[PLACEHOLDER] Education boards publish revised examination guidelines",
    slug: "placeholder-education-guidelines",
    excerpt: "Placeholder content only.",
    category: "education",
    categoryLabel: "Education",
    imageUrl:
      "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&q=80",
    imageAlt: "Placeholder education image",
    publishedAt: "2026-12-13T09:00:00+05:30",
    readingTimeMinutes: 3,
  },
  {
    id: "ln-2",
    title: "[PLACEHOLDER] Health experts share seasonal wellness recommendations",
    slug: "placeholder-health-wellness",
    excerpt: "Placeholder content only.",
    category: "health",
    categoryLabel: "Health",
    imageUrl:
      "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&q=80",
    imageAlt: "Placeholder health image",
    publishedAt: "2026-12-13T08:30:00+05:30",
    readingTimeMinutes: 4,
  },
  {
    id: "ln-3",
    title: "[PLACEHOLDER] Cultural festival calendar announced for major cities",
    slug: "placeholder-cultural-festival",
    excerpt: "Placeholder content only.",
    category: "entertainment",
    categoryLabel: "Entertainment",
    imageUrl:
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600&q=80",
    imageAlt: "Placeholder entertainment image",
    publishedAt: "2026-12-13T08:00:00+05:30",
    readingTimeMinutes: 2,
  },
  {
    id: "ln-4",
    title: "[PLACEHOLDER] International summit focuses on sustainable trade",
    slug: "placeholder-sustainable-trade",
    excerpt: "Placeholder content only.",
    category: "world",
    categoryLabel: "World",
    imageUrl:
      "https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=600&q=80",
    imageAlt: "Placeholder world image",
    publishedAt: "2026-12-13T07:15:00+05:30",
    readingTimeMinutes: 5,
  },
  {
    id: "ln-5",
    title: "[PLACEHOLDER] Local administration outlines civic improvement plan",
    slug: "placeholder-civic-plan",
    excerpt: "Placeholder content only.",
    category: "india",
    categoryLabel: "India",
    imageUrl:
      "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=600&q=80",
    imageAlt: "Placeholder city image",
    publishedAt: "2026-12-13T06:30:00+05:30",
    readingTimeMinutes: 3,
  },
  {
    id: "ln-6",
    title: "[PLACEHOLDER] Research institutions share findings on climate patterns",
    slug: "placeholder-climate-research",
    excerpt: "Placeholder content only.",
    category: "world",
    categoryLabel: "World",
    imageUrl:
      "https://images.unsplash.com/photo-1611273426858-450d8e3c9fce?w=600&q=80",
    imageAlt: "Placeholder climate image",
    publishedAt: "2026-12-12T20:00:00+05:30",
    readingTimeMinutes: 6,
  },
];

export const INDIA_NEWS: NewsArticle[] = LATEST_NEWS.filter(
  (a) => a.category === "india" || a.category === "politics" || a.category === "education"
).slice(0, 4);

export const WORLD_NEWS: NewsArticle[] = LATEST_NEWS.filter(
  (a) => a.category === "world"
).concat(TOP_STORIES.slice(0, 1));

export const POLITICS_NEWS: NewsArticle[] = TOP_STORIES.filter(
  (a) => a.category === "politics"
).concat(LATEST_NEWS.slice(0, 2));

export const BUSINESS_TECH_NEWS: NewsArticle[] = TOP_STORIES.filter(
  (a) => a.category === "business" || a.category === "technology"
);

export const TRENDING_NEWS: NewsArticle[] = [
  ...TOP_STORIES.slice(0, 2),
  ...LATEST_NEWS.slice(0, 3),
];

export const VIDEO_ITEMS: VideoItem[] = [
  {
    id: "v1",
    title: "[PLACEHOLDER] Editorial desk brief — week ahead",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1495020689067-958852a7765e?w=800&q=80",
    duration: "3:24",
    source: "youtube",
    publishedAt: "2026-12-12T18:00:00+05:30",
  },
  {
    id: "v2",
    title: "[PLACEHOLDER] Field report from regional coverage",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1585829365295-ab7cd400c167?w=800&q=80",
    duration: "5:12",
    source: "youtube",
    publishedAt: "2026-12-11T16:00:00+05:30",
  },
  {
    id: "v3",
    title: "[PLACEHOLDER] Explainer: how the newsroom works",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=800&q=80",
    duration: "4:01",
    source: "youtube",
    publishedAt: "2026-12-10T14:00:00+05:30",
  },
];

export const PHOTO_STORIES: PhotoStory[] = [
  {
    id: "p1",
    title: "[PLACEHOLDER] City life in frames",
    imageUrl:
      "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800&q=80",
    imageAlt: "Placeholder photo story",
    photoCount: 12,
    publishedAt: "2026-12-12T12:00:00+05:30",
  },
  {
    id: "p2",
    title: "[PLACEHOLDER] Landscapes of the season",
    imageUrl:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
    imageAlt: "Placeholder landscape gallery",
    photoCount: 8,
    publishedAt: "2026-12-11T10:00:00+05:30",
  },
  {
    id: "p3",
    title: "[PLACEHOLDER] Cultural moments captured",
    imageUrl:
      "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&q=80",
    imageAlt: "Placeholder culture gallery",
    photoCount: 15,
    publishedAt: "2026-12-10T09:00:00+05:30",
  },
];
