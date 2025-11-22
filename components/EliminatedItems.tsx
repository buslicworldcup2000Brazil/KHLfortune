import React, { useState } from 'react';
import type { ElementItem } from '../types';
import { GemIcon } from './Icon';

interface EliminatedItemsProps {
  items: ElementItem[];
}

export const EliminatedItems: React.FC<EliminatedItemsProps> = ({ items }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Mobile Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden fixed top-4 right-4 z-50 p-2 bg-gradient-to-br from-[#333333] to-[#1A1A1A] rounded-full border border-[#C0C0C0] shadow-lg"
        aria-label="Toggle eliminated items list"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#E0E0E0]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
        </svg>
      </button>

      {/* Item List */}
      <div className={`fixed top-0 right-0 h-full md:h-auto md:max-h-[calc(100vh-2rem)] z-40 p-4 md:p-6 transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : 'translate-x-full'} md:translate-x-0`}>
        <div className="bg-[#121212] bg-opacity-80 backdrop-blur-sm border border-[#C0C0C0] rounded-lg shadow-2xl shadow-black/50 p-4 w-48">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-bold text-[#E0E0E0] tracking-wider">
              ВЫЛЕТЕВШИЕ ({items.length})
            </h2>
          </div>
          <ul className="space-y-2 max-h-[70vh] overflow-y-auto pr-2">
            {items.map((item) => (
              <li key={item.id} className="group flex items-center justify-between p-2 rounded-md transition-colors duration-300 animate-fade-in">
                 <style>{`
                    @keyframes fade-in {
                        from { opacity: 0; transform: translateX(10px); }
                        to { opacity: 1; transform: translateX(0); }
                    }
                    .animate-fade-in { animation: fade-in 0.5s ease-out forwards; }
                 `}</style>
                <div className="flex items-center min-w-0">
                  <GemIcon className="w-5 h-5 text-[#A9A9A9] mr-3 shrink-0" />
                  <span className="text-[#C0C0C0] text-sm truncate">{item.name}</span>
                </div>
              </li>
            ))}
            {items.length === 0 && (
                <li className="text-center text-sm text-[#A9A9A9] italic py-4">Список пуст</li>
            )}
          </ul>
        </div>
      </div>
    </>
  );
};