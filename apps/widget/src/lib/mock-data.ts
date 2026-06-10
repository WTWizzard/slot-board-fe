import { Service, Slot } from '@slotboard/types';
import { addDays, setHours, setMinutes, addMinutes } from 'date-fns';

const STAFF_1 = {
  id: 'staff-1',
  name: 'Elena Popescu',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Elena',
};

const STAFF_2 = {
  id: 'staff-2',
  name: 'Maria Ionescu',
  avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Maria',
};

export const MOCK_SERVICES: Service[] = [
  {
    id: 'svc-1',
    name: 'Manicure Classic',
    nameRo: 'Manichiură Clasică',
    duration: 60,
    price: 400,
    currency: 'MDL',
    staff: STAFF_1,
  },
  {
    id: 'svc-2',
    name: 'Pedicure SPA',
    nameRo: 'Pedichiură SPA',
    duration: 90,
    price: 650,
    currency: 'MDL',
    staff: STAFF_1,
  },
  {
    id: 'svc-3',
    name: 'Haircut & Styling',
    nameRo: 'Tunsoare & Aranjare',
    duration: 45,
    price: 350,
    currency: 'MDL',
    staff: STAFF_2,
  },
];

export const generateMockSlots = (date: Date): Slot[] => {
  const slots: Slot[] = [];
  const startHour = 9;
  const endHour = 18;

  for (let i = startHour; i < endHour; i++) {
    // Slot 1: hour:00
    const start1 = setMinutes(setHours(date, i), 0);
    slots.push({
      id: `slot-${date.toISOString()}-${i}-00`,
      start: start1,
      end: addMinutes(start1, 60),
      available: Math.random() > 0.3, // 70% available
    });

    // Slot 2: hour:30
    const start2 = setMinutes(setHours(date, i), 30);
    slots.push({
      id: `slot-${date.toISOString()}-${i}-30`,
      start: start2,
      end: addMinutes(start2, 60),
      available: Math.random() > 0.3,
    });
  }
  return slots;
};


