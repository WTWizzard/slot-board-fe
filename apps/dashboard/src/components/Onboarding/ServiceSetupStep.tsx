import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { api } from '@slotboard/api-client';
import { v4 as uuidv4 } from 'uuid';
import { ArrowRight, Plus, Trash2 } from 'lucide-react';
import { Service } from '@slotboard/types';

interface ServiceSetupStepProps {
  onComplete: () => void;
}

interface ServiceFormData {
  name: string;
  price: number;
  duration: number;
}

export const ServiceSetupStep: React.FC<ServiceSetupStepProps> = ({ onComplete }) => {
  const [services, setServices] = useState<Service[]>([]);
  const { register, handleSubmit, reset, formState: { errors } } = useForm<ServiceFormData>({
    defaultValues: {
      duration: 60,
      price: 0
    }
  });

  const onAddService = async (data: ServiceFormData) => {
    // Create a default staff member if none exists
    let staff = (await api.staff.list())[0];
    if (!staff) {
      staff = {
        id: uuidv4(),
        name: 'Staff Member',
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix'
      };
      await api.staff.save(staff);
    }

    const newService: Service = {
      id: uuidv4(),
      ...data,
      currency: 'MDL',
      staff: staff
    };

    await api.services.save(newService);
    setServices([...services, newService]);
    reset();
  };

  return (
    <div className="max-w-md mx-auto">
      <h2 className="text-2xl font-bold mb-4">Add your services</h2>
      <p className="text-gray-500 mb-8">Add at least one service to get started.</p>

      <div className="space-y-4 mb-8">
        {services.map((service) => (
          <div key={service.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border">
            <div>
              <div className="font-medium">{service.name}</div>
              <div className="text-sm text-gray-500">{service.duration} min • {service.price} MDL</div>
            </div>
          </div>
        ))}
      </div>
      
      <form onSubmit={handleSubmit(onAddService)} className="space-y-4 border-t pt-6">
        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Service Name
            </label>
            <input
              {...register('name', { required: true })}
              className="w-full px-4 py-2 border rounded-lg"
              placeholder="e.g. Manicure"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Price (MDL)
            </label>
            <input
              type="number"
              {...register('price', { required: true, min: 0 })}
              className="w-full px-4 py-2 border rounded-lg"
              placeholder="0"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Duration (min)
            </label>
            <input
              type="number"
              {...register('duration', { required: true, min: 15, step: 15 })}
              className="w-full px-4 py-2 border rounded-lg"
              defaultValue={60}
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full flex items-center justify-center px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Service
        </button>
      </form>

      <div className="mt-8 pt-6 border-t">
        <button
          onClick={onComplete}
          disabled={services.length === 0}
          className={`w-full flex items-center justify-center px-4 py-2 rounded-lg text-white
            ${services.length > 0 ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-300 cursor-not-allowed'}`}
        >
          Complete Setup
          <ArrowRight className="w-4 h-4 ml-2" />
        </button>
      </div>
    </div>
  );
};
