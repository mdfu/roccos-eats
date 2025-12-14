export interface MenuItem {
  id: string;
  name: string;
  category: string;
  description: string;
  price?: string;
  image?: string;
  vividposId?: string;
}

export interface Review {
  id: string;
  platform: 'yelp' | 'google';
  author: string;
  rating: number;
  text: string;
  date: string;
  url?: string;
}

export interface BusinessInfo {
  name: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  phone?: string;
  email?: string;
  hours: {
    [key: string]: string;
  };
}

