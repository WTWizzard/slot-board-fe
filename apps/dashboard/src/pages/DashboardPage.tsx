import React from 'react';
import { Users, Calendar, TrendingUp, DollarSign } from 'lucide-react';

export const DashboardPage: React.FC = () => {
  const stats = [
    { label: 'Total Bookings', value: '124', change: '+12%', icon: Calendar, color: 'bg-blue-50 text-blue-600' },
    { label: 'Active Customers', value: '45', change: '+5%', icon: Users, color: 'bg-purple-50 text-purple-600' },
    { label: 'Revenue (MDL)', value: '15,200', change: '+18%', icon: DollarSign, color: 'bg-green-50 text-green-600' },
    { label: 'Avg. Booking Value', value: '320', change: '-2%', icon: TrendingUp, color: 'bg-orange-50 text-orange-600' },
  ];

  return (
    <div className="space-y-8">
       <div>
         <h2 className="text-2xl font-bold text-gray-900">Dashboard Overview</h2>
         <p className="text-gray-500">Welcome back, here is what's happening today.</p>
       </div>

       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
         {stats.map((stat) => (
           <div key={stat.label} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
             <div className="flex items-center justify-between mb-4">
               <div className={`p-3 rounded-lg ${stat.color}`}>
                 <stat.icon className="w-6 h-6" />
               </div>
               <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                 stat.change.startsWith('+') ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'
               }`}>
                 {stat.change}
               </span>
             </div>
             <h3 className="text-2xl font-bold text-gray-900">{stat.value}</h3>
             <p className="text-sm text-gray-500 mt-1">{stat.label}</p>
           </div>
         ))}
       </div>
       
       {/* Placeholder for Charts */}
       <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 min-h-[300px] flex items-center justify-center text-gray-400">
            Revenue Chart Placeholder
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 min-h-[300px] flex items-center justify-center text-gray-400">
            Bookings Trend Placeholder
          </div>
       </div>
    </div>
  );
};


