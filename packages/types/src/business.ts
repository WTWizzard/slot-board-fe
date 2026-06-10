
export interface Staff {
  id: string;
  name: string;
  avatar?: string;
}

export interface Location {
  id: string;
  name: string;
  address: string;
  city?: string;
}

export interface Service {
  id: string;
  name: string;
  nameRo?: string;
  duration: number; // minutes
  price: number;
  currency: string;
  staff: Staff;
}

export interface Business {
  id: string;
  name: string;
  slug: string;
  locale: 'ru' | 'ro';
  createdAt: string;
}
