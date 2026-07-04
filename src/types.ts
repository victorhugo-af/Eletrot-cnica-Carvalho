export interface Service {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
  image: string;
  benefits: string[];
  ctaText: string;
}

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  location: string;
  year: string;
  image: string;
  details: string[];
  problem?: string;
  solution?: string;
  result?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  comment: string;
  rating: number;
  date: string;
  sourceUrl: string;
  avatarUrl?: string;
  verified?: boolean;
}

export interface Award {
  id: string;
  title: string;
  organization: string;
  year: string;
  description: string;
}
