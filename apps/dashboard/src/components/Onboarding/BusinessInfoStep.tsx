import React from 'react';
import { useForm } from 'react-hook-form';
import { api } from '@slotboard/api-client';
import { v4 as uuidv4 } from 'uuid';
import { ArrowRight } from 'lucide-react';

interface BusinessInfoStepProps {
  onNext: () => void;
}

interface FormData {
  name: string;
  slug: string;
  locale: 'ru' | 'ro';
}

export const BusinessInfoStep: React.FC<BusinessInfoStepProps> = ({ onNext }) => {
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    defaultValues: {
      locale: 'ru'
    }
  });

  const onSubmit = async (data: FormData) => {
    await api.business.save({
      id: uuidv4(),
      ...data,
      createdAt: new Date().toISOString()
    });
    onNext();
  };

  return (
    <div className="max-w-md mx-auto">
      <h2 className="text-2xl font-bold mb-4">Tell us about your business</h2>
      <p className="text-gray-500 mb-8">This information will be shown to your customers.</p>
      
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Business Name
          </label>
          <input
            {...register('name', { required: 'Name is required' })}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
            placeholder="e.g. Anna's Nails"
          />
          {errors.name && <span className="text-red-500 text-sm">{errors.name.message}</span>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Unique Link (Slug)
          </label>
          <div className="flex">
            <span className="inline-flex items-center px-3 rounded-l-lg border border-r-0 border-gray-300 bg-gray-50 text-gray-500 sm:text-sm">
              slotboard.app/
            </span>
            <input
              {...register('slug', { 
                required: 'Slug is required',
                pattern: {
                  value: /^[a-z0-9-]+$/,
                  message: 'Only lowercase letters, numbers, and hyphens allowed'
                }
              })}
              className="flex-1 px-4 py-2 border rounded-r-lg focus:ring-2 focus:ring-blue-500"
              placeholder="annas-nails"
            />
          </div>
          {errors.slug && <span className="text-red-500 text-sm">{errors.slug.message}</span>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Default Language
          </label>
          <select
            {...register('locale')}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            <option value="ru">Russian (Русский)</option>
            <option value="ro">Romanian (Română)</option>
          </select>
        </div>

        <button
          type="submit"
          className="w-full flex items-center justify-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Next Step
          <ArrowRight className="w-4 h-4 ml-2" />
        </button>
      </form>
    </div>
  );
};
