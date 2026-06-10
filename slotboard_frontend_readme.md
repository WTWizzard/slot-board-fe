# SlotBoard Frontend

> Lightweight appointment booking widget for micro-businesses in Moldova/CIS markets

## 🎯 Project Overview

SlotBoard is a messenger-first booking platform competing against Altegio by focusing on:
- **Rapid deployment** (< 24 hours to first booking)
- **Native messenger integration** (Telegram/WhatsApp)
- **Minimal complexity** (no CRM bloat)
- **Multi-language support** (RU/RO)

## 🛠 Tech Stack

### Core Technologies
- **React 18+** with TypeScript
- **Vite** - Build tool & dev server
- **Tailwind CSS** - Utility-first styling
- **shadcn/ui** - Component library
- **Zustand** - State management
- **React Hook Form + Zod** - Form handling & validation
- **react-i18next** - Internationalization (RU/RO)
- **Vite PWA** - Progressive Web App support

### Additional Libraries
- **react-big-calendar** - Calendar component
- **date-fns** - Date manipulation
- **WebSocket (native)** - Real-time slot updates
- **Recharts** - Analytics charts

## 📁 Project Structure

```
slotboard-frontend/
├── apps/
│   ├── widget/              # Embeddable booking widget
│   │   ├── src/
│   │   │   ├── components/
│   │   │   │   ├── SlotPicker/
│   │   │   │   ├── ServiceSelector/
│   │   │   │   ├── BookingForm/
│   │   │   │   └── ConfirmationModal/
│   │   │   ├── hooks/
│   │   │   │   ├── useAvailability.ts
│   │   │   │   ├── useWebSocket.ts
│   │   │   │   └── useBooking.ts
│   │   │   ├── stores/
│   │   │   │   └── bookingStore.ts
│   │   │   ├── lib/
│   │   │   │   ├── api-client.ts
│   │   │   │   └── embed.ts
│   │   │   ├── App.tsx
│   │   │   └── main.tsx
│   │   ├── public/
│   │   └── vite.config.ts
│   │
│   ├── dashboard/           # Business admin panel
│   │   ├── src/
│   │   │   ├── components/
│   │   │   │   ├── Calendar/
│   │   │   │   ├── BookingList/
│   │   │   │   ├── Onboarding/
│   │   │   │   ├── Analytics/
│   │   │   │   └── Settings/
│   │   │   ├── pages/
│   │   │   │   ├── DashboardPage.tsx
│   │   │   │   ├── CalendarPage.tsx
│   │   │   │   ├── BookingsPage.tsx
│   │   │   │   ├── AnalyticsPage.tsx
│   │   │   │   └── SettingsPage.tsx
│   │   │   ├── hooks/
│   │   │   ├── stores/
│   │   │   └── lib/
│   │   └── vite.config.ts
│   │
│   └── landing/             # Marketing website
│       ├── src/
│       │   ├── components/
│       │   ├── pages/
│       │   └── App.tsx
│       └── vite.config.ts
│
├── packages/
│   ├── ui/                  # Shared components (shadcn/ui)
│   │   ├── src/
│   │   │   ├── button.tsx
│   │   │   ├── calendar.tsx
│   │   │   ├── dialog.tsx
│   │   │   └── ...
│   │   └── package.json
│   │
│   ├── api-client/          # Type-safe API client
│   │   ├── src/
│   │   │   ├── client.ts
│   │   │   ├── types.ts
│   │   │   └── endpoints/
│   │   └── package.json
│   │
│   ├── config/              # Shared configs
│   │   ├── eslint-config/
│   │   ├── typescript-config/
│   │   └── tailwind-config/
│   │
│   └── types/               # Shared TypeScript types
│       ├── src/
│       │   ├── booking.ts
│       │   ├── business.ts
│       │   └── common.ts
│       └── package.json
│
├── package.json
├── pnpm-workspace.yaml
└── turbo.json
```

## 🚀 Getting Started

### Prerequisites
- Node.js 20+
- pnpm 8+

### Installation

```bash
# Clone repository
git clone https://github.com/yourusername/slotboard.git
cd slotboard

# Install dependencies
pnpm install

# Set up environment variables
cp apps/widget/.env.example apps/widget/.env
cp apps/dashboard/.env.example apps/dashboard/.env

# Start development servers
pnpm dev
```

### Environment Variables

**Widget (`apps/widget/.env`)**
```env
VITE_API_URL=http://localhost:3000/api/v1
VITE_WS_URL=ws://localhost:3000
VITE_DEFAULT_LOCALE=ru
```

**Dashboard (`apps/dashboard/.env`)**
```env
VITE_API_URL=http://localhost:3000/api/v1
VITE_WS_URL=ws://localhost:3000
VITE_GOOGLE_CLIENT_ID=your_google_oauth_client_id
```

## 📦 Core Features

### Widget (Month 1 - MVP)

#### 1. Slot Selection UI
```typescript
interface SlotPickerProps {
  businessSlug: string;
  serviceId?: string;
  staffId?: string;
  maxSlots?: number; // Default: 5
  onSlotSelect: (slot: Slot) => void;
}
```

**Features:**
- Display next 3-5 available slots (mobile-first)
- Real-time availability via WebSocket
- Fast slot booking (< 2 clicks)
- Loading states & error handling

#### 2. Service/Staff Selector
```typescript
interface Service {
  id: string;
  name: string;
  nameRo?: string;
  duration: number; // minutes
  price: number;
  currency: string;
  staff: {
    id: string;
    name: string;
    avatar?: string;
  };
}
```

**Features:**
- Quick service browsing
- Staff availability indicators
- Price display with currency
- Bi-lingual labels (RU/RO)

#### 3. Customer Booking Form
```typescript
interface BookingFormData {
  name: string;
  phone: string;
  messenger?: 'telegram' | 'whatsapp';
  messengerHandle?: string;
  notes?: string;
  utmSource?: string;
}
```

**Features:**
- Minimal fields (name + contact)
- Phone validation
- Messenger preference selection
- Zod validation schema
- Auto-capture UTM parameters

#### 4. Widget Embedding
```html
<!-- Script embed -->
<script src="https://cdn.slotboard.app/widget.js"></script>
<script>
  SlotBoard.init({
    businessSlug: 'my-salon',
    locale: 'ru',
    theme: {
      primaryColor: '#3b82f6',
      fontFamily: 'Inter'
    }
  });
</script>

<!-- iFrame embed -->
<iframe 
  src="https://widget.slotboard.app/my-salon" 
  width="100%" 
  height="600px"
  frameborder="0">
</iframe>
```

**Configuration:**
```typescript
interface WidgetConfig {
  businessSlug: string;
  locale?: 'ru' | 'ro';
  theme?: {
    primaryColor: string;
    fontFamily: string;
    borderRadius?: string;
  };
  defaultService?: string;
  showOnlyNextSlots?: number;
  enableAnalytics?: boolean;
}
```

### Dashboard (Month 1 - MVP)

#### 1. Onboarding Flow
**Steps:**
1. Business info (name, address, timezone)
2. Staff import (CSV/manual)
3. Service setup
4. Widget code generation

**Components:**
- `OnboardingWizard` - Multi-step form
- `StaffImport` - CSV upload + validation
- `ServiceEditor` - Inline service creation
- `WidgetCodeGenerator` - Copy-paste code snippets

#### 2. Calendar View
```typescript
interface CalendarEvent {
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

**Features:**
- Daily/weekly grid views
- Drag-and-drop rescheduling
- Color-coded status
- Quick actions (confirm/cancel)
- Time slot blocking

#### 3. Booking Management
**Actions:**
- Confirm booking (send notification)
- Cancel booking (refund if applicable)
- Reschedule (suggest new slots)
- Mark as no-show
- Add internal notes

#### 4. Customer Database
```typescript
interface Customer {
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

**Features:**
- Search & filter
- Booking history
- Contact info management
- Tag/segment customers

### Advanced Features (Month 2+)

#### 5. Analytics Dashboard
```typescript
interface Analytics {
  totalBookings: number;
  confirmedRate: number;
  noShowRate: number;
  hourlyUtilization: Record<string, number>;
  leadSources: Record<string, number>;
  revenueByService: Record<string, number>;
  popularTimeSlots: { hour: number; count: number }[];
}
```

**Charts:**
- Booking trends (line chart)
- Lead sources (pie chart)
- Service popularity (bar chart)
- Hourly utilization (heatmap)

#### 6. Public Booking Pages
**URL Structure:**
```
https://slotboard.app/book/{businessSlug}
https://slotboard.app/book/{businessSlug}/{serviceSlug}
```

**Features:**
- SEO-optimized (meta tags, structured data)
- Server-side rendering (future: Next.js migration)
- Niche-specific templates:
  - Sauna/Bath: Day/evening/24h slots
  - Notary: Next available prominently
  - Car service: "Come now" urgent slots

## 🎨 UI/UX Guidelines

### Design Principles
1. **Mobile-first**: 90% of bookings happen on mobile
2. **< 3 clicks to book**: Minimize friction
3. **Real-time feedback**: Show availability instantly
4. **Clear CTAs**: Large buttons, high contrast
5. **Trust signals**: Show business info, reviews

### Responsive Breakpoints
```typescript
const breakpoints = {
  sm: '640px',  // Mobile
  md: '768px',  // Tablet
  lg: '1024px', // Desktop
  xl: '1280px', // Large desktop
};
```

### Color Scheme
```typescript
// Default theme (customizable per business)
const theme = {
  primary: '#3b82f6',    // Blue
  secondary: '#10b981',  // Green
  danger: '#ef4444',     // Red
  warning: '#f59e0b',    // Amber
  neutral: '#6b7280',    // Gray
};
```

### Typography
```css
font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
```

## 🌐 Internationalization

### Supported Locales
- `ru` - Russian (default)
- `ro` - Romanian

### Translation Structure
```typescript
// apps/widget/src/locales/ru.json
{
  "booking": {
    "selectTime": "Выберите время",
    "selectService": "Выберите услугу",
    "confirm": "Подтвердить",
    "cancel": "Отменить",
    "yourName": "Ваше имя",
    "phoneNumber": "Номер телефона",
    "telegram": "Telegram",
    "whatsapp": "WhatsApp"
  },
  "errors": {
    "slotTaken": "Это время уже занято",
    "invalidPhone": "Неверный номер телефона",
    "networkError": "Ошибка соединения"
  }
}
```

### Usage
```typescript
import { useTranslation } from 'react-i18next';

function BookingForm() {
  const { t } = useTranslation();
  
  return (
    <button>{t('booking.confirm')}</button>
  );
}
```

## 📡 API Integration

### API Client Setup
```typescript
// packages/api-client/src/client.ts
import axios from 'axios';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor (add auth token)
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default apiClient;
```

### Key Endpoints

**Widget API:**
```typescript
// Get available slots
GET /api/v1/businesses/:slug/availability
  ?serviceId=xxx
  &staffId=xxx
  &date=2024-03-15

// Create booking
POST /api/v1/businesses/:slug/bookings
{
  serviceId: string;
  staffId: string;
  startTime: DateTime;
  customer: {
    name: string;
    phone: string;
    messenger?: string;
  };
  utmSource?: string;
}

// Get services
GET /api/v1/businesses/:slug/services
```

**Dashboard API:**
```typescript
// Get bookings
GET /api/v1/dashboard/bookings
  ?status=pending
  &from=2024-03-01
  &to=2024-03-31

// Update booking
PATCH /api/v1/dashboard/bookings/:id
{
  status: 'confirmed' | 'cancelled';
  notes?: string;
}

// Get analytics
GET /api/v1/dashboard/analytics
  ?from=2024-03-01
  &to=2024-03-31

// Import CSV
POST /api/v1/dashboard/import/csv
FormData { file: File }
```

### WebSocket Events
```typescript
// Real-time updates
const socket = new WebSocket(import.meta.env.VITE_WS_URL);

socket.addEventListener('message', (event) => {
  const data = JSON.parse(event.data);
  
  switch (data.type) {
    case 'SLOT_TAKEN':
      // Remove slot from available list
      break;
    case 'BOOKING_CONFIRMED':
      // Update booking status
      break;
    case 'STAFF_UNAVAILABLE':
      // Disable staff slots
      break;
  }
});
```

## 🔄 State Management

### Zustand Store Example
```typescript
// apps/widget/src/stores/bookingStore.ts
import { create } from 'zustand';

interface BookingState {
  selectedService: Service | null;
  selectedStaff: Staff | null;
  selectedSlot: Slot | null;
  customer: CustomerInfo | null;
  
  setSelectedService: (service: Service) => void;
  setSelectedStaff: (staff: Staff) => void;
  setSelectedSlot: (slot: Slot) => void;
  setCustomer: (customer: CustomerInfo) => void;
  reset: () => void;
}

export const useBookingStore = create<BookingState>((set) => ({
  selectedService: null,
  selectedStaff: null,
  selectedSlot: null,
  customer: null,
  
  setSelectedService: (service) => set({ selectedService: service }),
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
```

## 📱 PWA Features

### Service Worker Strategy
```typescript
// apps/widget/vite.config.ts
import { VitePWA } from 'vite-plugin-pwa';

export default {
  plugins: [
    VitePWA({
      registerType: 'autoUpdate',
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg}'],
        runtimeCaching: [
          {
            urlPattern: /^https:\/\/api\.slotboard\.app\/.*$/,
            handler: 'NetworkFirst',
            options: {
              cacheName: 'api-cache',
              expiration: {
                maxEntries: 50,
                maxAgeSeconds: 300, // 5 minutes
              },
            },
          },
        ],
      },
      manifest: {
        name: 'SlotBoard',
        short_name: 'SlotBoard',
        description: 'Quick appointment booking',
        theme_color: '#3b82f6',
        icons: [
          {
            src: 'pwa-192x192.png',
            sizes: '192x192',
            type: 'image/png',
          },
        ],
      },
    }),
  ],
};
```

### Offline Queue
```typescript
// Enqueue bookings when offline
interface OfflineBooking {
  id: string;
  payload: BookingPayload;
  timestamp: number;
  retryCount: number;
}

const offlineQueue: OfflineBooking[] = 
  JSON.parse(localStorage.getItem('offline_queue') || '[]');

// Sync when online
window.addEventListener('online', async () => {
  for (const booking of offlineQueue) {
    try {
      await apiClient.post('/bookings', booking.payload);
      // Remove from queue
    } catch (error) {
      booking.retryCount++;
      // Keep in queue, retry later
    }
  }
});
```

## 🧪 Testing

### Unit Tests (Vitest)
```typescript
// apps/widget/src/components/SlotPicker.test.tsx
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SlotPicker } from './SlotPicker';

describe('SlotPicker', () => {
  it('renders available slots', () => {
    const slots = [
      { id: '1', start: new Date(), available: true },
    ];
    
    render(<SlotPicker slots={slots} />);
    expect(screen.getByText(/10:00/)).toBeInTheDocument();
  });
  
  it('disables taken slots', () => {
    // Test implementation
  });
});
```

### E2E Tests (Playwright)
```typescript
// e2e/booking-flow.spec.ts
import { test, expect } from '@playwright/test';

test('complete booking flow', async ({ page }) => {
  await page.goto('http://localhost:5173');
  
  // Select service
  await page.click('[data-testid="service-haircut"]');
  
  // Select slot
  await page.click('[data-testid="slot-10-00"]');
  
  // Fill form
  await page.fill('[name="name"]', 'John Doe');
  await page.fill('[name="phone"]', '+37312345678');
  
  // Submit
  await page.click('[data-testid="confirm-booking"]');
  
  // Verify confirmation
  await expect(page.locator('.confirmation')).toBeVisible();
});
```

## 🚀 Build & Deployment

### Build Commands
```bash
# Build widget
pnpm build:widget

# Build dashboard
pnpm build:dashboard

# Build all apps
pnpm build
```

### Deployment (Vercel)
```json
// vercel.json (root)
{
  "builds": [
    { "src": "apps/widget/package.json", "use": "@vercel/static-build" },
    { "src": "apps/dashboard/package.json", "use": "@vercel/static-build" }
  ],
  "routes": [
    { "src": "/widget/(.*)", "dest": "/apps/widget/$1" },
    { "src": "/dashboard/(.*)", "dest": "/apps/dashboard/$1" }
  ]
}
```

### CDN Distribution
```typescript
// Widget CDN bundle
// https://cdn.slotboard.app/widget.js
// https://cdn.slotboard.app/widget.css

// Versioned releases
// https://cdn.slotboard.app/v1.2.3/widget.js
```

## 📊 Performance Targets

- **Widget Load**: < 500ms (First Contentful Paint)
- **Time to Interactive**: < 1s
- **Bundle Size**: < 150KB (gzipped)
- **Lighthouse Score**: 90+ (Performance, Accessibility)

### Optimization Strategies
1. **Code Splitting**: Lazy load components
2. **Image Optimization**: WebP format, lazy loading
3. **Tree Shaking**: Remove unused code
4. **Compression**: Brotli/gzip
5. **Caching**: Service worker + CDN

## 🔒 Security

### Input Validation
```typescript
import { z } from 'zod';

const bookingSchema = z.object({
  name: z.string().min(2).max(50),
  phone: z.string().regex(/^\+373\d{8}$/),
  messenger: z.enum(['telegram', 'whatsapp']).optional(),
});

// Usage
const result = bookingSchema.safeParse(formData);
if (!result.success) {
  // Handle validation errors
}
```

### XSS Prevention
- Sanitize user inputs with DOMPurify
- Use React's built-in escaping
- CSP headers via Vercel config

### CORS
```typescript
// Widget needs to work on any domain
// Backend should allow widget origin
// Dashboard restricted to slotboard.app
```

## 📈 Analytics Integration

### UTM Tracking
```typescript
// Auto-capture from URL
const urlParams = new URLSearchParams(window.location.search);
const utmSource = urlParams.get('utm_source');
const utmMedium = urlParams.get('utm_medium');
const utmCampaign = urlParams.get('utm_campaign');

// Include in booking payload
const bookingData = {
  // ...other fields
  utmSource,
  utmMedium,
  utmCampaign,
};
```

### Event Tracking
```typescript
// Track key events
const trackEvent = (eventName: string, properties?: object) => {
  // Send to analytics backend
  fetch('/api/v1/analytics/events', {
    method: 'POST',
    body: JSON.stringify({
      event: eventName,
      properties,
      timestamp: new Date().toISOString(),
    }),
  });
};

// Usage
trackEvent('widget_loaded', { businessSlug });
trackEvent('service_selected', { serviceId });
trackEvent('booking_completed', { bookingId });
```

## 🐛 Error Handling

### Error Boundary
```typescript
import { ErrorBoundary } from 'react-error-boundary';

function ErrorFallback({ error }: { error: Error }) {
  return (
    <div role="alert">
      <h2>Something went wrong</h2>
      <pre>{error.message}</pre>
    </div>
  );
}

<ErrorBoundary FallbackComponent={ErrorFallback}>
  <Widget />
</ErrorBoundary>
```

### API Error Handling
```typescript
try {
  const response = await apiClient.post('/bookings', data);
} catch (error) {
  if (axios.isAxiosError(error)) {
    if (error.response?.status === 409) {
      // Slot already taken
      showError('This time is no longer available');
    } else if (error.response?.status === 422) {
      // Validation error
      showError('Please check your information');
    } else {
      // Generic error
      showError('Something went wrong. Please try again.');
    }
  }
}
```

## 📝 Contributing

### Code Style
- Follow ESLint rules
- Use Prettier for formatting
- Write meaningful commit messages
- Add tests for new features

### Git Workflow
```bash
# Create feature branch
git checkout -b feature/slot-picker-redesign

# Make changes, commit
git add .
git commit -m "feat(widget): redesign slot picker for mobile"

# Push and create PR
git push origin feature/slot-picker-redesign
```

## 📞 Support

- **Documentation**: https://docs.slotboard.app
- **Issues**: https://github.com/yourusername/slotboard/issues
- **Email**: dev@slotboard.app

---

**License**: MIT