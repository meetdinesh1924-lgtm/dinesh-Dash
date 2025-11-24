import { LucideIcon } from "lucide-react";

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  priceStart: string;
}

export interface Product {
  id: string;
  title: string;
  category: 'E-Book' | 'Wall Art' | 'Kids' | 'Guide';
  price: string;
  image: string;
  description: string;
  popular?: boolean;
}

export enum SectionId {
  HOME = 'home',
  SERVICES = 'services',
  PORTFOLIO = 'portfolio',
  CONTACT = 'contact',
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}