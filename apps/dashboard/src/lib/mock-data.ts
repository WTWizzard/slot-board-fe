import { CalendarEvent, Customer, BookingFormData } from '@slotboard/types';
import { addHours, startOfToday, addDays, subDays } from 'date-fns';

export const MOCK_EVENTS: CalendarEvent[] = [
  {
    id: 'evt-1',
    title: 'Manicure - Elena Popescu',
    start: addHours(startOfToday(), 10),
    end: addHours(startOfToday(), 11),
    status: 'confirmed',
    customer: {
      name: 'Elena Popescu',
      phone: '+373 69 123 456',
    },
    service: {
      name: 'Manicure Classic',
      price: 400,
    },
  },
  {
    id: 'evt-2',
    title: 'Haircut - Ion Vasile',
    start: addHours(startOfToday(), 12),
    end: addHours(startOfToday(), 13),
    status: 'pending',
    customer: {
      name: 'Ion Vasile',
      phone: '+373 68 987 654',
    },
    service: {
      name: 'Haircut',
      price: 300,
    },
  },
  {
    id: 'evt-3',
    title: 'Pedicure - Maria Ionescu',
    start: addHours(addDays(startOfToday(), 1), 14),
    end: addHours(addDays(startOfToday(), 1), 15.5),
    status: 'confirmed',
    customer: {
      name: 'Maria Ionescu',
      phone: '+373 79 555 444',
    },
    service: {
      name: 'Pedicure SPA',
      price: 650,
    },
  },
];

export const MOCK_CUSTOMERS: Customer[] = [
  {
    id: 'cust-1',
    name: 'Elena Popescu',
    phone: '+373 69 123 456',
    totalBookings: 5,
    noShowCount: 0,
    lastVisit: subDays(new Date(), 14),
    telegram: '@elenap',
  },
  {
    id: 'cust-2',
    name: 'Ion Vasile',
    phone: '+373 68 987 654',
    totalBookings: 2,
    noShowCount: 1,
    lastVisit: subDays(new Date(), 30),
    whatsapp: '+37368987654',
  },
];


