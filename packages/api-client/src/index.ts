export { default as apiClient } from './client';
export * from '@slotboard/types';

import apiClient from './client';
import { Business, BookingPayload, Service, Staff, Location, BookingFormData, Slot } from '@slotboard/types';

// Auth API
export const auth = {
  register: (data: any) => apiClient.post('/auth/register', data),
  login: (data: any) => apiClient.post('/auth/login', data),
  logout: () => apiClient.post('/auth/logout'),
  refresh: () => apiClient.post('/auth/refresh'),
};

// Dashboard/Private API
export const api = {
  business: {
    // Get current business (authenticated) or by slug (public)
    get: async (slug?: string) => {
      if (slug) {
        const res = await apiClient.get<Business>(`/businesses/${slug}`);
        return res.data;
      }

      // Try to get list of businesses for current user
      try {
        const res = await apiClient.get<Business[]>('/businesses');
        if (Array.isArray(res.data) && res.data.length > 0) {
          return res.data[0];
        }
      } catch (error) {
        // If /businesses fails or returns 404, we might want to try /me or just throw
        console.warn('Failed to list businesses', error);
      }

      const res = await apiClient.get<Business>('/businesses/me');
      return res.data;
    },
    update: async (data: Partial<Business>) => {
      const res = await apiClient.patch<Business>('/businesses', data);
      return res.data;
    },
  },
  locations: {
    list: async () => {
      const res = await apiClient.get<Location[]>('/locations');
      return res.data;
    },
    create: async (data: Partial<Location>) => {
      const res = await apiClient.post<Location>('/locations', data);
      return res.data;
    },
    update: async (id: string, data: Partial<Location>) => {
      const res = await apiClient.patch<Location>(`/locations/${id}`, data);
      return res.data;
    },
    delete: async (id: string) => {
      await apiClient.delete(`/locations/${id}`);
    },
  },
  services: {
    list: async () => {
      const res = await apiClient.get<Service[]>('/services');
      return res.data;
    },
    create: async (data: Partial<Service>) => {
      const res = await apiClient.post<Service>('/services', data);
      return res.data;
    },
    update: async (id: string, data: Partial<Service>) => {
      const res = await apiClient.patch<Service>(`/services/${id}`, data);
      return res.data;
    },
    delete: async (id: string) => {
      await apiClient.delete(`/services/${id}`);
    },
  },
  staff: {
    list: async (locationId?: string) => {
      const res = await apiClient.get<Staff[]>('/staff', { params: { locationId } });
      return res.data;
    },
    create: async (data: Partial<Staff>) => {
      const res = await apiClient.post<Staff>('/staff', data);
      return res.data;
    },
    update: async (id: string, data: Partial<Staff>) => {
      const res = await apiClient.patch<Staff>(`/staff/${id}`, data);
      return res.data;
    },
    delete: async (id: string) => {
      await apiClient.delete(`/staff/${id}`);
    },
  },
  bookings: {
    list: async (params?: { status?: string; from?: string; to?: string }) => {
      const res = await apiClient.get('/dashboard/bookings', { params });
      return res.data;
    },
    create: async (
      formData: BookingFormData,
      service: Service & { staff: Staff | Staff[] },
      slot: Slot,
      businessSlug: string
    ) => {
      const staff = Array.isArray(service.staff) ? service.staff[0] : service.staff;
      if (!staff) throw new Error('Service has no staff assigned');
      const payload: BookingPayload = {
        serviceId: service.id,
        staffId: staff.id,
        startTime: new Date(slot.start).toISOString(),
        customer: {
          name: formData.name,
          phone: formData.phone,
          telegram: formData.messenger === 'telegram' ? formData.messengerHandle : undefined,
          whatsapp: formData.messenger === 'whatsapp' ? formData.messengerHandle : undefined,
        },
        notes: formData.notes,
        utmSource: formData.utmSource,
      };
      return widgetApi.createBooking(businessSlug, payload);
    },
    update: async (id: string, data: any) => {
      const res = await apiClient.patch(`/dashboard/bookings/${id}`, data);
      return res.data;
    },
  },
};

// Public/Widget API
export const widgetApi = {
  getBusiness: async (slug: string) => {
    const res = await apiClient.get<Business>(`/businesses/${slug}`);
    return res.data;
  },
  getServices: async (slug: string) => {
    const res = await apiClient.get<Service[]>(`/businesses/${slug}/services`);
    return res.data;
  },
  getStaff: async (slug: string, serviceId?: string, locationId?: string) => {
    const res = await apiClient.get<Staff[]>('/staff/public', {
      params: { businessSlug: slug, serviceId, locationId }
    });
    return res.data;
  },
  getAvailability: async (slug: string, date: string, serviceId: string, staffId: string, timezone?: string) => {
    const res = await apiClient.get<{ date: string; slots: { start: string; end: string; available: boolean }[] }>(
      `/businesses/${slug}/availability`,
      { params: { date, serviceId, staffId, timezone } }
    );
    return res.data;
  },
  createBooking: async (slug: string, payload: BookingPayload) => {
    const res = await apiClient.post(`/businesses/${slug}/bookings`, payload);
    return res.data;
  },
};
