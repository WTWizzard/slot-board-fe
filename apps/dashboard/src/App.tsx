import { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { CalendarPage } from './pages/CalendarPage';
import { BookingsPage } from './pages/BookingsPage';
import { CustomersPage } from './pages/CustomersPage';
import { DashboardPage } from './pages/DashboardPage';
import { SettingsPage } from './pages/SettingsPage';
import { StepWizard } from './components/Onboarding/StepWizard';
import { api } from '@slotboard/api-client';
import { Business } from '@slotboard/types';

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [business, setBusiness] = useState<Business | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkBusiness = async () => {
      try {
        const data = await api.business.get();
        setBusiness(data);
      } catch (error) {
        console.error('Failed to fetch business:', error);
      } finally {
        setIsLoading(false);
      }
    };

    checkBusiness();
  }, []);

  const handleOnboardingComplete = async () => {
    const data = await api.business.get();
    setBusiness(data);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'calendar':
        return <CalendarPage />;
      case 'bookings':
        return <BookingsPage />;
      case 'customers':
        return <CustomersPage />;
      case 'settings':
        return <SettingsPage />;
      case 'dashboard':
      default:
        return <DashboardPage />;
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!business) {
    return <StepWizard onComplete={handleOnboardingComplete} />;
  }

  return (
    <div className="flex h-screen bg-gray-50 font-sans">
      <Sidebar currentPage={currentPage} onNavigate={setCurrentPage} />
      <main className="flex-1 overflow-auto p-8">
        {renderPage()}
      </main>
    </div>
  );
}

export default App;
