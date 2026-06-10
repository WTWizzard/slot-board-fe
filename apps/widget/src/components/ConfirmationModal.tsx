import React from 'react';
import { Button } from '@slotboard/ui';
import { CheckCircle } from 'lucide-react';
import { useBookingStore } from '../stores/bookingStore';

interface ConfirmationModalProps {
  open: boolean;
  onClose: () => void;
}

export const ConfirmationModal: React.FC<ConfirmationModalProps> = ({ open, onClose }) => {
  const { selectedSlot, selectedService } = useBookingStore();

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-300">
        <div className="p-8 text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-8 h-8 text-green-600" />
          </div>
          
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Booking Confirmed!</h2>
          <p className="text-gray-600 mb-6">
            You are booked for <span className="font-semibold text-gray-900">{selectedService?.name}</span> on{' '}
            <span className="font-semibold text-gray-900">
              {selectedSlot?.start.toLocaleDateString()} at {selectedSlot?.start.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
          </p>
          
          <div className="space-y-3">
            <p className="text-sm text-gray-500">
              We've sent the details to your messenger.
            </p>
            
            <Button 
              onClick={onClose} 
              className="w-full bg-gray-900 hover:bg-gray-800 text-white"
            >
              Done
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};


