import { Timestamp } from 'firebase/firestore';

export type AdminRole = 'super_admin' | 'editor';

export interface SiteSettings {
  businessName: string;
  headline: string;
  heroIntro: string;
  heroImageUrl?: string;
  overviewTitle: string;
  overviewSummary: string;
  impactHeadline?: string;
  impactSummary?: string;
  aboutIntro: string;
  vision: string;
  mission: string;
  values: string[];
  historySummary: string;
  directorName: string;
  directorTitle: string;
  directorNote: string;
  officeAddress: string;
  contactEmail?: string;
  contactPhone?: string;
  whatsappNumber?: string;
  facebookUrl?: string;
  linkedinUrl?: string;
  instagramUrl?: string;
  mapLat: number;
  mapLng: number;
  mapZoom: number;
  mapLabel: string;
  updatedAt?: Timestamp;
}

export interface ServiceItem {
  id: string;
  title: string;
  slug: string;
  category: string;
  description: string;
  benefits: string[];
  imageUrl?: string;
  featured: boolean;
  sortOrder: number;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  projectDate: string;
  outcomes: string;
  location: string;
  imageUrl?: string;
  featured: boolean;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  caption?: string;
  imageUrl: string;
  createdAt?: Timestamp;
}

export interface NewsArticle {
  id: string;
  title: string;
  category: string;
  summary: string;
  content: string;
  publishedDate: string;
  imageUrl?: string;
  published: boolean;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface EnquiryItem {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  serviceInterest?: string;
  message: string;
  status: 'new' | 'in_progress' | 'resolved';
  createdAt?: Timestamp;
}

export interface AdminUser {
  id: string;
  email: string;
  displayName: string;
  role: AdminRole;
  addedBy: string;
  createdAt?: Timestamp;
}
