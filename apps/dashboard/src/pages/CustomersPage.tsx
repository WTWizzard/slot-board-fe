import React from 'react';
import { MOCK_CUSTOMERS } from '../lib/mock-data';
import { format } from 'date-fns';

export const CustomersPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Customers</h2>
        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
          Add Customer
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-left text-sm text-gray-500">
          <thead className="bg-gray-50 text-xs uppercase font-semibold text-gray-700">
            <tr>
              <th className="px-6 py-4">Name</th>
              <th className="px-6 py-4">Contact</th>
              <th className="px-6 py-4">Stats</th>
              <th className="px-6 py-4">Last Visit</th>
              <th className="px-6 py-4">Tags</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {MOCK_CUSTOMERS.map((customer) => (
              <tr key={customer.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="font-medium text-gray-900">{customer.name}</div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-gray-900">{customer.phone}</div>
                  <div className="flex gap-2 mt-1">
                    {customer.telegram && <span className="text-xs bg-blue-50 text-blue-700 px-1.5 py-0.5 rounded">Telegram</span>}
                    {customer.whatsapp && <span className="text-xs bg-green-50 text-green-700 px-1.5 py-0.5 rounded">WhatsApp</span>}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-xs text-gray-500">
                    <span className="font-medium text-gray-900">{customer.totalBookings}</span> bookings
                  </div>
                  {customer.noShowCount > 0 && (
                    <div className="text-xs text-red-500 font-medium mt-0.5">
                      {customer.noShowCount} no-shows
                    </div>
                  )}
                </td>
                <td className="px-6 py-4 text-gray-500">
                  {customer.lastVisit ? format(customer.lastVisit, 'MMM d, yyyy') : '-'}
                </td>
                <td className="px-6 py-4">
                  <div className="flex gap-1 flex-wrap">
                    {customer.tags?.map(tag => (
                      <span key={tag} className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs">
                        {tag}
                      </span>
                    )) || <span className="text-gray-400 italic text-xs">No tags</span>}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};


