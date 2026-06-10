# SlotBoard Project Summary & Backend Context

This document summarizes the current state of the SlotBoard project (Frontend) to assist in building the Backend.

## 1. Project Structure (Monorepo)

The project uses `pnpm` workspaces with the following structure:

*   **apps/**
    *   `widget`: Embeddable booking widget (React/Vite). Client-facing.
    *   `dashboard`: Business admin panel (React/Vite). Business-owner facing.
    *   `landing`: Marketing website (React/Vite).
*   **packages/**
    *   `api-client`: Shared `axios` instance and API definition.
    *   `types`: Shared TypeScript interfaces (Data Models).
    *   `ui`: Shared UI components (`shadcn/ui`).
    *   `config`: Shared configurations.

## 2. Tech Stack

*   **Frontend**: React 18, Vite, Tailwind CSS, Zustand, React Query (implied/likely), react-i18next.
*   **Package Manager**: pnpm
*   **Build System**: TurboRepo

## 3. Data Models (from `packages/types`)

These interfaces are the single source of truth for data structures.

### Business
```typescript
export interface Business {
  id: string;
  name: string;
  slug: string; // Unique identifier for URL/API
  locale: 'ru' | 'ro';
  createdAt: string;
}
```

### Services & Staff
```typescript
export interface Staff {
  id: string;
  name: string;
  avatar?: string;
}

export interface Service {
  id: string;
  name: string;
  nameRo?: string; // Romanian translation
  duration: number; // minutes
  price: number;
  currency: string;
  staff: Staff; // NOTE: Current frontend type implies one staff per service instance, or simplified model
}
```

### Slots & Bookings
```typescript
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
```

### Customers
```typescript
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
```

## 4. API Contract (Expected Endpoints)

The frontend expects the following REST API endpoints (base URL: `/api/v1`).

### Auth
*   **Headers**: `Authorization: Bearer <token>` (stored in localStorage `auth_token`).

### Widget API (Public/Client)
*   `GET /businesses/:slug/availability`: Get slots.
    *   Query params: `serviceId`, `staffId`, `date`.
*   `POST /businesses/:slug/bookings`: Create a new booking.
    *   Body: `BookingPayload` (Service, Staff, Time, Customer info).
*   `GET /businesses/:slug/services`: List services for a business.

### Dashboard API (Private/Admin)
*   `GET /dashboard/bookings`: List bookings.
    *   Query: `status`, `from`, `to`.
*   `PATCH /dashboard/bookings/:id`: Update booking (status, notes).
*   `GET /dashboard/analytics`: Get analytics data.
*   `POST /dashboard/import/csv`: Import staff/data via CSV.

### WebSocket Events
The frontend expects a WebSocket connection (e.g., at `ws://localhost:3000`) for real-time updates.

*   **Client -> Server**: (Standard connection)
*   **Server -> Client (Messages)**:
    *   `SLOT_TAKEN`: Remove slot from available list.
    *   `BOOKING_CONFIRMED`: Update booking status in UI.
    *   `STAFF_UNAVAILABLE`: Disable staff slots dynamically.

## 5. Frontend Environment Variables

*   `VITE_API_URL`: Base URL for API (e.g., `http://localhost:3000/api/v1`)
*   `VITE_WS_URL`: WebSocket URL (e.g., `ws://localhost:3000`)
*   `VITE_DEFAULT_LOCALE`: Default language (`ru`)

## 6. Next Steps for Backend

1.  **Setup**: Initialize a Node.js/NestJS/Go/Python backend.
2.  **DB Schema**: Map the interfaces above to database tables (Postgres/SQL recommended for relational data like bookings).
3.  **API Implementation**: Implement the endpoints listed in Section 4.
4.  **Real-time**: Implement WebSocket server for slot updates.
5.  **Auth**: Implement JWT handling for Dashboard routes.
