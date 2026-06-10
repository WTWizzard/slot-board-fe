import { useState, useEffect } from 'react';
import { ServiceSelector } from './components/ServiceSelector';
import { SlotPicker } from './components/SlotPicker';
import { BookingForm } from './components/BookingForm';
import { ConfirmationModal } from './components/ConfirmationModal';
import { useBookingStore } from './stores/bookingStore';
import { ChevronLeft } from 'lucide-react';
import { BookingFormData, Service, Business } from '@slotboard/types';
import { api, widgetApi } from '@slotboard/api-client';

function normalizeServices(raw: any[]): Service[] {
  return raw.map((s) => {
    const staff = Array.isArray(s.staff) ? s.staff[0] : s.staff;
    return {
      id: s.id,
      name: s.name,
      nameRo: s.nameRo,
      duration: s.duration,
      price: typeof s.price === 'number' ? s.price : Number(s.price),
      currency: s.currency || 'MDL',
      staff: staff || { id: '', name: '—' },
    };
  });
}

interface AppProps {
  businessSlug: string;
  theme?: {
    primaryColor?: string;
  };
}

function App({ businessSlug, theme }: AppProps) {
  const { selectedService, selectedSlot, setSelectedService, setSelectedSlot, reset } = useBookingStore();
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [services, setServices] = useState<Service[]>([]);
  const [business, setBusiness] = useState<Business | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        setIsLoading(true);
        const businessData = await widgetApi.getBusiness(businessSlug);
        const servicesData = await widgetApi.getServices(businessSlug);
        setBusiness(businessData);
        setServices(normalizeServices(servicesData));
      } catch (err) {
        console.error(err);
        setError('Failed to load business data');
      } finally {
        setIsLoading(false);
      }
    };

    if (businessSlug) {
      loadData();
    }
  }, [businessSlug]);

  const handleBack = () => {
    if (selectedSlot) {
      setSelectedSlot(null);
    } else if (selectedService) {
      setSelectedService(null);
    }
  };

  const handleBookingSubmit = async (data: BookingFormData) => {
    if (!selectedService || !selectedSlot || !business) return;

    setIsSubmitting(true);
    try {
      await api.bookings.create(data, selectedService, selectedSlot, business.slug);
      setShowConfirmation(true);
    } catch (err) {
      console.error(err);
      alert('Failed to create booking');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCloseConfirmation = () => {
    setShowConfirmation(false);
    reset();
  };

  if (isLoading) {
    return <div className="min-h-[200px] flex items-center justify-center">Loading...</div>;
  }

  if (error) {
    return <div className="min-h-[200px] flex items-center justify-center text-red-500">{error}</div>;
  }

  const currentStep = selectedSlot ? 3 : selectedService ? 2 : 1;
  const primaryColor = theme?.primaryColor || '#3b82f6';

  return (
    <div className="min-h-screen bg-gray-100 md:py-12 font-sans">
      <div className="max-w-md mx-auto bg-white md:rounded-2xl shadow-lg min-h-screen md:min-h-[600px] flex flex-col overflow-hidden relative">
        {/* Header */}
        <div className="bg-white border-b p-4 sticky top-0 z-10 flex items-center justify-between">
          {(selectedService || selectedSlot) ? (
            <button 
              onClick={handleBack}
              className="p-2 -ml-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <ChevronLeft className="w-6 h-6 text-gray-600" />
            </button>
          ) : (
            <div className="w-10" />
          )}
          <h1 className="font-bold text-lg text-gray-900">{business?.name || 'SlotBoard'}</h1>
          <div className="w-10" />
        </div>

        {/* Progress Bar */}
        <div className="h-1 bg-gray-100 w-full">
          <div 
            className="h-full transition-all duration-500 ease-out"
            style={{ 
              width: `${(currentStep / 3) * 100}%`,
              backgroundColor: primaryColor 
            }}
          />
        </div>

        {/* Content */}
        <div className="flex-1 p-4 overflow-y-auto">
          {!selectedService ? (
            <ServiceSelector services={services} />
          ) : !selectedSlot ? (
            <SlotPicker businessSlug={businessSlug} />
          ) : (
            <BookingForm onSubmit={handleBookingSubmit} isSubmitting={isSubmitting} />
          )}
        </div>

        <ConfirmationModal open={showConfirmation} onClose={handleCloseConfirmation} />
      </div>
    </div>
  );
}

export default App;
