import { create } from 'zustand';
import { Service, Staff, Slot, BookingFormData } from '@slotboard/types';

interface BookingState {
  selectedService: Service | null;
  selectedStaff: Staff | null;
  selectedSlot: Slot | null;
  customer: BookingFormData | null;
  
  setSelectedService: (service: Service | null) => void;
  setSelectedStaff: (staff: Staff | null) => void;
  setSelectedSlot: (slot: Slot | null) => void;
  setCustomer: (customer: BookingFormData | null) => void;
  reset: () => void;
}

export const useBookingStore = create<BookingState>((set) => ({
  selectedService: null,
  selectedStaff: null,
  selectedSlot: null,
  customer: null,
  
  setSelectedService: (service) => set({ selectedService: service, selectedStaff: service?.staff || null }),
  setSelectedStaff: (staff) => set({ selectedStaff: staff }),
  setSelectedSlot: (slot) => set({ selectedSlot: slot }),
  setCustomer: (customer) => set({ customer }),
  reset: () => set({
    selectedService: null,
    selectedStaff: null,
    selectedSlot: null,
    customer: null,
  }),
}));

