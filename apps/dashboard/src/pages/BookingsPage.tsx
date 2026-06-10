import React, { useEffect, useState } from 'react';
import { format } from 'date-fns';
import { api } from '@slotboard/api-client';
import { CalendarEvent } from '@slotboard/types';

export const BookingsPage: React.FC = () => {
  const [bookings, setBookings] = useState<CalendarEvent[]>([]);

  useEffect(() => {
    api.bookings.list().then(setBookings);
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Bookings</h2>
        <div className="flex gap-2">
           <input 
             type="text" 
             placeholder="Search bookings..." 
             className="px-4 py-2 border rounded-lg text-sm w-64"
           />
           <button className="px-4 py-2 border rounded-lg text-sm hover:bg-gray-50">Filter</button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left text-sm text-gray-500">
          <thead className="bg-gray-50 text-xs uppercase font-semibold text-gray-700">
            <tr>
              <th className="px-6 py-4">Customer</th>
              <th className="px-6 py-4">Service</th>
              <th className="px-6 py-4">Date & Time</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Amount</th>
              <th className="px-6 py-4">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {bookings.length === 0 && (
              <tr>
                <td colSpan={6} className="px-6 py-8 text-center text-gray-400">
                  No bookings found
                </td>
              </tr>
            )}
            {bookings.map((booking) => (
              <tr key={booking.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="font-medium text-gray-900">{booking.customer.name}</div>
                  <div className="text-xs text-gray-400">{booking.customer.phone}</div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-gray-900">{booking.service.name}</div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-gray-900">{format(new Date(booking.start), 'MMM d, yyyy')}</div>
                  <div className="text-xs text-gray-400">
                    {format(new Date(booking.start), 'HH:mm')} - {format(new Date(booking.end), 'HH:mm')}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium
                    ${booking.status === 'confirmed' ? 'bg-green-100 text-green-800' : 
                      booking.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-gray-100 text-gray-800'}`}>
                    {booking.status}
                  </span>
                </td>
                <td className="px-6 py-4 font-medium text-gray-900">
                  {booking.service.price} MDL
                </td>
                <td className="px-6 py-4">
                  <button className="text-blue-600 hover:text-blue-900 font-medium text-xs">Edit</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
