import React from 'react';
import type { ElementItem } from '../types';
import { XIcon } from './Icon';

interface FinalItemModalProps {
  item: ElementItem | null;
  onClose: () => void;
}

export const FinalItemModal: React.FC<FinalItemModalProps> = ({ item, onClose }) => {
  if (!item) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-50 animate-fade-in-fast"
      role="dialog"
      aria-modal="true"
      aria-labelledby="final-item-title"
    >
      <style>{`.animate-fade-in-fast { animation: fadeIn 0.3s ease-out forwards; } @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }`}</style>
      <div
        className="relative bg-gradient-to-br from-[#1A1A1A] to-[#0A0A0A] border-2 border-[#C0C0C0] rounded-xl shadow-2xl shadow-black/70 p-8 w-full max-w-md m-4 text-center"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[#A9A9A9] hover:text-white transition-colors"
          aria-label="Close modal"
        >
          <XIcon className="w-6 h-6" />
        </button>

        <h2 id="final-item-title" className="text-xl font-semibold text-[#A9A9A9] tracking-widest mb-4">
          Вы смотрите сегодня:
        </h2>
        <p className="text-4xl font-bold text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.5)]">
          {item.name}
        </p>
      </div>
    </div>
  );
};
