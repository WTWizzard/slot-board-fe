import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { auth } from '@slotboard/api-client';
import { ArrowRight } from 'lucide-react';

interface RegisterPageProps {
  onRegisterSuccess: () => void;
  onLoginClick: () => void;
}

export const RegisterPage: React.FC<RegisterPageProps> = ({ onRegisterSuccess, onLoginClick }) => {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (data: any) => {
    setLoading(true);
    setError(null);
    try {
      const payload = {
        email: data.email,
        password: data.password,
        firstName: data.firstName,
        lastName: data.lastName,
        businessName: data.businessName,
        slug: data.slug,
        locale: 'ru', // Default or selected
      };
      
      const res = await auth.register(payload);
      localStorage.setItem('auth_token', res.data.token);
      onRegisterSuccess();
    } catch (err: any) {
      console.error('Registration failed', err);
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-8">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8">
        <h2 className="text-2xl font-bold mb-6 text-center">Get Started with SlotBoard</h2>
        
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
             <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">First Name</label>
                <input
                  {...register('firstName', { required: 'First Name is required' })}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                />
                {errors.firstName && <span className="text-red-500 text-sm">{errors.firstName.message as string}</span>}
             </div>
             <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
                <input
                  {...register('lastName', { required: 'Last Name is required' })}
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                />
                {errors.lastName && <span className="text-red-500 text-sm">{errors.lastName.message as string}</span>}
             </div>
          </div>

          <div>
             <label className="block text-sm font-medium text-gray-700 mb-1">Business Name</label>
             <input
               {...register('businessName', { required: 'Business Name is required' })}
               className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
             />
             {errors.businessName && <span className="text-red-500 text-sm">{errors.businessName.message as string}</span>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Business URL (Slug)</label>
            <div className="flex">
               <span className="inline-flex items-center px-3 rounded-l-lg border border-r-0 border-gray-300 bg-gray-50 text-gray-500 sm:text-sm">
                 /
               </span>
               <input
                 {...register('slug', { 
                   required: 'Slug is required',
                   pattern: {
                     value: /^[a-z0-9-]+$/,
                     message: 'Lowercase letters, numbers, hyphens only'
                   }
                 })}
                 className="flex-1 px-4 py-2 border rounded-r-lg focus:ring-2 focus:ring-blue-500"
                 placeholder="my-business"
               />
            </div>
            {errors.slug && <span className="text-red-500 text-sm">{errors.slug.message as string}</span>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input
              {...register('email', { required: 'Email is required' })}
              type="email"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
            />
            {errors.email && <span className="text-red-500 text-sm">{errors.email.message as string}</span>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input
              {...register('password', { required: 'Password is required', minLength: { value: 6, message: 'Min 6 chars' } })}
              type="password"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
            />
             {errors.password && <span className="text-red-500 text-sm">{errors.password.message as string}</span>}
          </div>

          {error && <div className="text-red-500 text-sm text-center">{error}</div>}

          <button
            type="submit"
            disabled={loading}
            className="w-full flex items-center justify-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? 'Creating Account...' : 'Create Account'}
            {!loading && <ArrowRight className="w-4 h-4 ml-2" />}
          </button>
        </form>

        <div className="mt-6 text-center text-sm">
          <span className="text-gray-500">Already have an account? </span>
          <button onClick={onLoginClick} className="text-blue-600 font-medium hover:underline">
            Log In
          </button>
        </div>
      </div>
    </div>
  );
};
