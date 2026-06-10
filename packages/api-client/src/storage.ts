import { Business, Service, Staff, CalendarEvent, BookingFormData } from '@slotboard/types';
import { v4 as uuidv4 } from 'uuid';

const STORAGE_KEYS = {
  BUSINESS: 'sb_business',
  SERVICES: 'sb_services',
  STAFF: 'sb_staff',
  BOOKINGS: 'sb_bookings',
};

class StorageAdapter {
  // Business
  getBusiness(): Business | null {
    const data = localStorage.getItem(STORAGE_KEYS.BUSINESS);
    return data ? JSON.parse(data) : null;
  }

  saveBusiness(business: Business): Business {
    localStorage.setItem(STORAGE_KEYS.BUSINESS, JSON.stringify(business));
    return business;
  }

  // Services
  getServices(): Service[] {
    const data = localStorage.getItem(STORAGE_KEYS.SERVICES);
    return data ? JSON.parse(data) : [];
  }

  saveService(service: Service): Service {
    const services = this.getServices();
    const index = services.findIndex(s => s.id === service.id);
    
    if (index >= 0) {
      services[index] = service;
    } else {
      services.push(service);
    }
    
    localStorage.setItem(STORAGE_KEYS.SERVICES, JSON.stringify(services));
    return service;
  }

  // Staff
  getStaff(): Staff[] {
    const data = localStorage.getItem(STORAGE_KEYS.STAFF);
    return data ? JSON.parse(data) : [];
  }

  saveStaff(staffMember: Staff): Staff {
    const staff = this.getStaff();
    const index = staff.findIndex(s => s.id === staffMember.id);
    
    if (index >= 0) {
      staff[index] = staffMember;
    } else {
      staff.push(staffMember);
    }
    
    localStorage.setItem(STORAGE_KEYS.STAFF, JSON.stringify(staff));
    return staffMember;
  }

  // Bookings
  getBookings(): CalendarEvent[] {
    const data = localStorage.getItem(STORAGE_KEYS.BOOKINGS);
    const bookings = data ? JSON.parse(data) : [];
    
    // Convert string dates back to Date objects
    return bookings.map((booking: any) => ({
      ...booking,
      start: new Date(booking.start),
      end: new Date(booking.end),
      customer: {
        ...booking.customer,
        lastVisit: booking.customer.lastVisit ? new Date(booking.customer.lastVisit) : undefined
      }
    }));
  }

  createBooking(
    formData: BookingFormData, 
    service: Service, 
    slot: { start: Date; end: Date },
    businessSlug: string
  ): CalendarEvent {
    const bookings = this.getBookings();
    
    const newBooking: CalendarEvent = {
      id: uuidv4(),
      title: `${formData.name} - ${service.name}`,
      start: slot.start,
      end: slot.end,
      status: 'pending',
      customer: {
        name: formData.name,
        phone: formData.phone,
      },
      service: {
        name: service.name,
        price: service.price,
      }
    };

    bookings.push(newBooking);
    localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(bookings));
    
    return newBooking;
  }
  
  // Helper to seed initial data if needed
  seedMockData() {
    if (!this.getBusiness()) {
      // Could seed default data here if requested, but for now we'll leave empty
    }
  }
  
  clear() {
    localStorage.clear();
  }
}

export const storage = new StorageAdapter();
