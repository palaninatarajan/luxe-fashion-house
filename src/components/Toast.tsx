import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const Toast: React.FC = () => {
  const { toastMessage } = useStore();

  if (!toastMessage) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-fade-up">
      <div className="bg-[#0B0B0C] text-[#FAF8F5] border border-[#C5A059]/40 px-5 py-3.5 shadow-xl flex items-center gap-3 max-w-sm">
        <CheckCircle2 className="w-4 h-4 text-[#C5A059] shrink-0" />
        <p className="text-xs tracking-wide">{toastMessage}</p>
      </div>
    </div>
  );
};
