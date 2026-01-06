export enum Language {
  EN = 'EN',
  FR = 'FR',
  DE = 'DE'
}

export interface LocalizedText {
  en: string;
  fr: string;
  de: string;
}

export interface Translation {
  [key: string]: LocalizedText;
}

export interface Destination {
  id: string;
  name: string;
  shortDesc: LocalizedText;
  fullDesc: LocalizedText;
  image: string;
  activities: string[];
  duration: string;
  priceRange: string;
  coordinates: { x: number; y: number }; // Percentage for map placement
}

export interface Experience {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  image: string;
}

export interface Review {
  id: number;
  name: string;
  rating: number;
  text: string;
  image?: string;
}

export interface BlogPost {
  id: number;
  title: string;
  summary: string;
  date: string;
  image: string;
}