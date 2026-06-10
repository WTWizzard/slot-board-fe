import React, { useEffect, useState } from 'react';
import { format, addDays, isSameDay, startOfToday } from 'date-fns';
import { ru } from 'date-fns/locale';
import { Slot } from '@slotboard/types';
import { useBookingStore } from '../stores/bookingStore';
import { widgetApi } from '@slotboard/api-client';
import { useWebSocket } from '../hooks/useWebSocket';

const WS_URL = import.meta.env.VITE_WS_URL || 'ws://localhost:3000';

interface SlotPickerProps {
  businessSlug: string;
}

export const SlotPicker: React.FC<SlotPickerProps> = ({ businessSlug }) => {
  const { selectedService, selectedSlot, setSelectedSlot } = useBookingStore();
  const [selectedDate, setSelectedDate] = useState<Date>(startOfToday());
  const [slots, setSlots] = useState<Slot[]>([]);
  const [loading, setLoading] = useState(false);
  const [slotError, setSlotError] = useState<string | null>(null);

  const dates = Array.from({ length: 5 }, (_, i) => addDays(startOfToday(), i));

  const staff = selectedService ? (Array.isArray(selectedService.staff) ? selectedService.staff[0] : selectedService.staff) : null;

  useWebSocket(WS_URL, (msg) => {
    if (msg.type === 'SLOT_TAKEN' && staff && selectedService && msg.staffId === staff.id && msg.serviceId === selectedService.id) {
      setSlots((prev) =>
        prev.map((s) => {
          const startMatch = new Date(s.start).toISOString() === msg.startTime;
          if (startMatch) return { ...s, available: false };
          return s;
        })
      );
    }
  });

  useEffect(() => {
    if (!selectedService || !businessSlug) return;

    const staff = Array.isArray(selectedService.staff) ? selectedService.staff[0] : selectedService.staff;
    if (!staff) {
      setSlots([]);
      return;
    }

    const fetchSlots = async () => {
      setLoading(true);
      setSlotError(null);
      try {
        const dateStr = format(selectedDate, 'yyyy-MM-dd');
        const { slots: apiSlots } = await widgetApi.getAvailability(
          businessSlug,
          dateStr,
          selectedService.id,
          staff.id,
          'Europe/Chisinau'
        );
        setSlots(
          apiSlots.map((s, i) => ({
            id: `slot-${s.start}-${i}`,
            start: new Date(s.start),
            end: new Date(s.end),
            available: s.available,
          }))
        );
      } catch (err) {
        console.error(err);
        setSlotError('Failed to load slots');
        setSlots([]);
      } finally {
        setLoading(false);
      }
    };

    fetchSlots();
  }, [selectedDate, selectedService, businessSlug]);

  if (!selectedService) return null;

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-900">Select Time / Выберите время</h2>
      </div>

      {/* Date Selector */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide -mx-4 px-4 md:mx-0 md:px-0">
        {dates.map((date) => {
          const isSelected = isSameDay(date, selectedDate);
          return (
            <button
              key={date.toISOString()}
              onClick={() => setSelectedDate(date)}
              className={`flex flex-col items-center min-w-[4.5rem] p-3 rounded-xl border transition-colors ${
                isSelected
                  ? 'bg-blue-600 border-blue-600 text-white shadow-md'
                  : 'bg-white border-gray-200 text-gray-700 hover:border-blue-300'
              }`}
            >
              <span className="text-xs font-medium uppercase opacity-80">
                {format(date, 'EEE', { locale: ru })}
              </span>
              <span className="text-lg font-bold">
                {format(date, 'd')}
              </span>
            </button>
          );
        })}
      </div>

      {/* Slots Grid */}
      <div className="space-y-2">
         <h3 className="text-sm font-medium text-gray-500">
           {format(selectedDate, 'd MMMM yyyy', { locale: ru })}
         </h3>
         
         {slotError ? (
           <div className="text-center py-8 text-red-500 bg-red-50 rounded-lg">{slotError}</div>
         ) : loading ? (
           <div className="grid grid-cols-3 gap-3 py-8 text-center text-gray-400">
             Loading slots...
           </div>
         ) : slots.length > 0 ? (
           <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
             {slots.map((slot) => {
                const isSelected = selectedSlot?.id === slot.id;
                return (
                  <button
                    key={slot.id}
                    disabled={!slot.available}
                    onClick={() => setSelectedSlot(slot)}
                    className={`
                      relative py-3 px-2 rounded-lg text-sm font-medium transition-all
                      ${!slot.available 
                        ? 'bg-gray-100 text-gray-300 cursor-not-allowed decoration-slice' 
                        : isSelected
                          ? 'bg-blue-600 text-white shadow-md scale-105'
                          : 'bg-white border border-gray-200 text-gray-700 hover:border-blue-400 hover:shadow-sm'
                      }
                    `}
                  >
                    {format(slot.start, 'HH:mm')}
                  </button>
                );
             })}
           </div>
         ) : (
           <div className="text-center py-8 text-gray-500 bg-gray-50 rounded-lg">
             No slots available for this date
           </div>
         )}
      </div>
    </div>
  );
};


