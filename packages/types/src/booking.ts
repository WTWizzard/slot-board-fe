export interface Slot {
  id: string;
  start: Date;
  end: Date;
  available: boolean;
}

export interface BookingFormData {
  name: string;
  phone: string;
  messenger?: 'telegram' | 'whatsapp';
  messengerHandle?: string;
  notes?: string;
  utmSource?: string;
}

export interface BookingPayload {
  serviceId: string;
  staffId: string;
  startTime: string;
  customer: {
    name: string;
    phone: string;
    telegram?: string;
    whatsapp?: string;
    email?: string;
  };
  notes?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
}

export interface CalendarEvent {
  id: string;
  title: string;
  start: Date;
  end: Date;
  status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
  customer: {
    name: string;
    phone: string;
  };
  service: {
    name: string;
    price: number;
  };
}
export interface Customer {
  id: string;
  name: string;
  phone: string;
  telegram?: string;
  whatsapp?: string;
  totalBookings: number;
  noShowCount: number;
  lastVisit?: Date;
  tags?: string[];
}


