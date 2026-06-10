import React, { useEffect, useState } from 'react';
import { api } from '@slotboard/api-client';
import { Business } from '@slotboard/types';
import { Copy, Check } from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const [business, setBusiness] = useState<Business | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    api.business.get().then(setBusiness);
  }, []);

  if (!business) return null;

  const embedCode = `<!-- SlotBoard Widget -->
<script src="https://cdn.slotboard.app/widget.js"></script>
<script>
  SlotBoard.init({
    businessSlug: '${business.slug}',
    theme: {
      primaryColor: '#3b82f6'
    }
  });
</script>`;

  const handleCopy = () => {
    navigator.clipboard.writeText(embedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-4xl">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Settings</h2>
      
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Business Profile</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Business Name</label>
            <input 
              type="text" 
              value={business.name} 
              readOnly
              className="w-full px-4 py-2 bg-gray-50 border rounded-lg text-gray-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Public Link</label>
            <div className="flex">
              <span className="inline-flex items-center px-3 rounded-l-lg border border-r-0 border-gray-300 bg-gray-50 text-gray-500 sm:text-sm">
                slotboard.app/
              </span>
              <input
                type="text"
                value={business.slug}
                readOnly
                className="flex-1 px-4 py-2 bg-gray-50 border rounded-r-lg text-gray-500"
              />
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-medium text-gray-900">Widget Installation</h3>
            <p className="text-sm text-gray-500 mt-1">Copy this code and paste it into your website's HTML.</p>
          </div>
        </div>

        <div className="relative group">
          <pre className="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm font-mono">
            {embedCode}
          </pre>
          <button
            onClick={handleCopy}
            className="absolute top-4 right-4 p-2 bg-white/10 hover:bg-white/20 rounded-lg text-white transition-colors"
            title="Copy to clipboard"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
          </button>
        </div>
        
        <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-100">
           <h4 className="font-medium text-blue-800 mb-2">Preview</h4>
           <p className="text-sm text-blue-600 mb-4">
             You can also share your direct booking link:
           </p>
           <a 
             href={`https://slotboard.app/book/${business.slug}`}
             target="_blank"
             rel="noopener noreferrer"
             className="text-blue-600 hover:underline font-medium break-all"
           >
             https://slotboard.app/book/{business.slug}
           </a>
        </div>
      </div>
    </div>
  );
};


