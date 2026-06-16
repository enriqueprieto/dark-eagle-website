export interface NavLink {
  label: string;
  href: string;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  items?: string[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
}

export interface MarketStat {
  id: string;
  label: string;
  value: string;
  detail: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  company?: string;
  message: string;
}

export interface ApiResponse<T> {
  data: T;
  success: boolean;
  message?: string;
}

export interface ContactSubmission extends ContactFormData {
  id: string;
  createdAt: string;
}
