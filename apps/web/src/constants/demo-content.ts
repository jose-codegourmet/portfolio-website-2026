/** @deprecated PawPair demo data — retained only for leftover Storybook examples. Prefer portfolio-content. */
export type PetProfile = {
  id: string;
  name: string;
  breed: string;
  city: string;
  image: string;
};

export type Testimonial = {
  id: string;
  quote: string;
  author: string;
  role: string;
};

export type PricingPlan = {
  id: string;
  name: string;
  price: string;
  description: string;
  features: string[];
  highlighted?: boolean;
};

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  image: string;
};

export const DEMO_PETS: PetProfile[] = [];
export const DEMO_TESTIMONIALS: Testimonial[] = [];
export const DEMO_PRICING_PLANS: PricingPlan[] = [];
export const DEMO_BLOG_POSTS: BlogPost[] = [];
