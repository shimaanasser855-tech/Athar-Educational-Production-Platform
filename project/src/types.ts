export type Page = 'home' | 'skills' | 'academy' | 'workshops' | 'lab' | 'market' | 'exhibitions' | 'portfolio' | 'dashboard' | 'operations';

export type Skill = {
  id: string;
  slug: string;
  title: string;
  description: string;
  level: 'primary' | 'secondary' | 'university';
  category: string;
  duration: string;
  image_url: string;
  accent: string;
};

export type Workshop = {
  id: string;
  slug: string;
  title: string;
  description: string;
  level: 'primary' | 'secondary' | 'university';
  format: 'online' | 'in_person';
  scheduled_at: string;
  location: string;
  instructor: string;
  seats_total: number;
  seats_available: number;
  image_url: string;
  status: 'open' | 'full' | 'closed';
};

export type Product = {
  id: string;
  creator_name: string;
  title: string;
  description: string;
  category: string;
  price: number;
  image_url: string;
  status: string;
  featured: boolean;
};

export type Project = {
  id: string;
  title: string;
  skill: string;
  description: string;
  status: 'draft' | 'in_review' | 'approved' | 'rejected';
  progress: number;
  cost: number;
  suggested_price: number;
  image_url: string | null;
};
