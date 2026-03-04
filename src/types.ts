export type Category = '골드바' | '실버바' | '아기돌제품' | '카드바' | '맞춤제작';

export interface Product {
  id: string;
  name: string;
  category: Category;
  price: number;
  image: string;
  description: string;
  isNew?: boolean;
  isBest?: boolean;
}

export interface Post {
  id: string;
  title: string;
  content: string;
  type: 'notice' | 'news' | 'price';
  createdAt: string;
}

export interface SiteConfig {
  bannerImage: string;
  themeColor: string;
  fontFamily: string;
}

export interface GoldPrice {
  id: string;
  name: string;
  nameEn: string;
  buyPrice: number;
  sellPrice: number;
  change: 'up' | 'down' | 'none';
  changeValue: number;
}

export interface ChartData {
  date: string;
  price: number;
}

export interface InternationalPrice {
  goldUsd: number;
  silverUsd: number;
  exchangeRate: number;
}

export interface Consultation {
  id: string;
  name: string;
  phone: string;
  email: string;
  content: string;
  preferredDate?: string;
  status: 'pending' | 'completed';
  createdAt: string;
}

export type Language = 'ko' | 'en';
