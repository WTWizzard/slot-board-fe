import React, { useState } from 'react';
import { BusinessInfoStep } from './BusinessInfoStep';
import { ServiceSetupStep } from './ServiceSetupStep';

interface StepWizardProps {
  onComplete: () => void;
}

export const StepWizard: React.FC<StepWizardProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-2xl rounded-2xl shadow-xl p-8">
        <div className="flex items-center justify-center mb-8">
          <div className="flex items-center space-x-2">
            <div className={`w-3 h-3 rounded-full ${step >= 1 ? 'bg-blue-600' : 'bg-gray-200'}`} />
            <div className={`w-12 h-1 rounded-full ${step >= 2 ? 'bg-blue-600' : 'bg-gray-200'}`} />
            <div className={`w-3 h-3 rounded-full ${step >= 2 ? 'bg-blue-600' : 'bg-gray-200'}`} />
          </div>
        </div>

        {step === 1 && (
          <BusinessInfoStep onNext={() => setStep(2)} />
        )}

        {step === 2 && (
          <ServiceSetupStep onComplete={onComplete} />
        )}
      </div>
    </div>
  );
};


