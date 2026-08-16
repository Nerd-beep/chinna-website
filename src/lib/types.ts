export type PublishStatus = "draft" | "published";
export type NewsletterStatus = "draft" | "scheduled" | "sent";
export type VentureStatus = "active" | "building" | "paused" | "archived";

export type Category = {
  id: string;
  name: string;
  slug: string;
  color: "blue" | "pink" | "orange" | "purple" | "green" | "yellow";
};

export type Thought = {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  coverImage: string | null;
  categoryId: string;
  tags: string[];
  publishedAt: string | null;
  seoTitle: string;
  seoDescription: string;
  status: PublishStatus;
  createdAt: string;
  updatedAt: string;
};

export type Venture = {
  id: string;
  name: string;
  slug: string;
  role: string;
  description: string;
  category: string;
  websiteUrl: string;
  startYear: number | null;
  status: VentureStatus;
  logoUrl: string | null;
  heroImage: string | null;
  gallery: string[];
  featured: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
};

export type TimelineEvent = {
  id: string;
  year: string;
  title: string;
  description: string;
  ventureId: string | null;
  sortOrder: number;
};

export type Newsletter = {
  id: string;
  subject: string;
  previewText: string;
  content: string;
  status: NewsletterStatus;
  scheduledAt: string | null;
  sentAt: string | null;
  recipientCount: number;
  deliveredCount: number;
  failedCount: number;
  lastError: string | null;
  createdAt: string;
  updatedAt: string;
};

export type Subscriber = {
  id: string;
  email: string;
  status: "active" | "unsubscribed";
  createdAt: string;
  unsubscribedAt: string | null;
};

export type ContactMessage = {
  id: string;
  name: string;
  email: string;
  company: string;
  subject: string;
  message: string;
  read: boolean;
  createdAt: string;
};

export type SpeakingEvent = {
  id: string;
  eventName: string;
  date: string | null;
  location: string;
  topic: string;
  imageUrl: string | null;
  videoUrl: string | null;
  recordingLink: string | null;
  presentationLink: string | null;
  createdAt: string;
};

export type MediaAsset = {
  id: string;
  filename: string;
  url: string;
  altText: string;
  mimeType: string;
  size: number;
  usage: string;
  createdAt: string;
};

export type SocialLink = {
  id: string;
  label: string;
  url: string;
};

export type SiteSettings = {
  siteName: string;
  tagline: string;
  heroHeadline: string;
  heroSubhead: string;
  portraitUrl: string;
  footerLine: string;
  linkedinUrl: string;
  socialLinks: SocialLink[];
  aboutHero: string;
  aboutEntrepreneur: string;
  aboutStrategist: string;
  aboutOperator: string;
  aboutHuman: string;
  aboutImagePrimary: string;
  aboutImageSecondary: string;
  speakingHeadline: string;
  speakingIntro: string;
  speakingTopics: string[];
  newsletterHeadline: string;
  newsletterIntro: string;
  contactHeadline: string;
  contactIntro: string;
  contactEmail: string;
  seoTitle: string;
  seoDescription: string;
  personJobTitle: string;
};

export type Activity = {
  id: string;
  label: string;
  createdAt: string;
};

export type CmsStore = {
  settings: SiteSettings;
  categories: Category[];
  thoughts: Thought[];
  ventures: Venture[];
  timeline: TimelineEvent[];
  newsletters: Newsletter[];
  subscribers: Subscriber[];
  messages: ContactMessage[];
  speaking: SpeakingEvent[];
  media: MediaAsset[];
  activity: Activity[];
};

export type ThemeSlug =
  | "finding-opportunities"
  | "scaling-businesses"
  | "customer-experience"
  | "technology"
  | "franchising"
  | "leadership";
