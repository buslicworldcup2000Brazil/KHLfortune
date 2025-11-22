import React from 'react';
import type { ElementItem } from '../types';

interface SelectedItemProps {
  item: ElementItem | null;
  onDismiss: () => void;
}

export const SelectedItemDisplay: React.FC<SelectedItemProps> = ({ item, onDismiss }) => {
  if (!item) {
    return null;
  }

  return (
    <div 
      className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[210px] h-[90px] flex flex-col items-center justify-center cursor-pointer"
      onClick={onDismiss}
      role="button"
      tabIndex={0}
      aria-label={`Selected item: ${item.name}. Click to dismiss.`}
    >
      <div className="w-full h-full bg-[#0A0A0A] border border-[#A9A9A9] rounded-lg shadow-2xl shadow-black/70 flex flex-col items-center justify-center p-2 animate-reveal pointer-events-none">
        <style>{`
          @keyframes reveal {
            0% { transform: translateY(100px) scale(0.8) rotateX(45deg); opacity: 0; }
            100% { transform: translateY(0) scale(1) rotateX(0deg); opacity: 1; }
          }
          .animate-reveal { animation: reveal 0.7s cubic-bezier(0.25, 1, 0.5, 1) forwards; }
        `}</style>
        <h3 className="text-[#C0C0C0] text-base font-semibold tracking-widest mb-1">ВЫБРАНО:</h3>
        <div className="text-xl font-bold text-white animate-final-spin">
           <style>{`
            @keyframes final-spin {
              0% { transform: rotateY(0deg) scale(0.5); }
              100% { transform: rotateY(360deg) scale(1); }
            }
            .animate-final-spin { animation: final-spin 0.8s ease-out forwards; animation-delay: 0.5s; }
          `}</style>
          {item.name}
        </div>
      </div>
    </div>
  );
};
