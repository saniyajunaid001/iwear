export enum Category {
  SUNGLASSES = 'Sunglasses',
  PRESCRIPTION = 'Prescription',
  BLUE_LIGHT = 'Blue Light',
  CONTACT_LENSES = 'Contact Lenses',
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category: Category;
  description: string;
  image: string;
  tryOnImage: string; // PNG with transparency for overlay
  trending?: boolean;
}

export interface Influencer {
  id: string;
  name: string;
  handle: string;
  image: string;
  picks: string[]; // Product IDs
}

export interface UserProfile {
  name: string;
  favorites: string[];
  orderHistory: { id: string; date: string; total: number }[];
}
