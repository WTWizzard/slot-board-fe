import React from 'react';
import { Service } from '@slotboard/types';
import { useBookingStore } from '../stores/bookingStore';
import { Button } from '@slotboard/ui';
import { Check } from 'lucide-react';

interface ServiceSelectorProps {
  services: Service[];
}

export const ServiceSelector: React.FC<ServiceSelectorProps> = ({ services }) => {
  const { selectedService, setSelectedService } = useBookingStore();

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold text-gray-900">Select Service / Выберите услугу</h2>
      <div className="grid gap-3">
        {services.map((service) => {
          const isSelected = selectedService?.id === service.id;
          return (
            <div
              key={service.id}
              className={`relative flex items-center justify-between p-4 border rounded-lg cursor-pointer transition-all ${
                isSelected
                  ? 'border-blue-600 bg-blue-50 ring-1 ring-blue-600'
                  : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
              }`}
              onClick={() => setSelectedService(service)}
            >
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h3 className="font-medium text-gray-900">{service.name}</h3>
                  <span className="text-sm font-semibold text-gray-900">
                    {service.price} {service.currency}
                  </span>
                </div>
                <p className="text-sm text-gray-500 mt-1">{service.nameRo}</p>
                <div className="flex items-center mt-2 text-xs text-gray-500">
                  <span className="bg-gray-100 px-2 py-1 rounded mr-2">
                    {service.duration} min
                  </span>
                  <span>With {service.staff.name}</span>
                </div>
              </div>
              {isSelected && (
                <div className="absolute right-4 top-4">
                  <Check className="w-5 h-5 text-blue-600" />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};


