import React, { useState } from 'react';
import type { ElementItem } from '../types';
import { GemIcon, PlusIcon, RevertIcon, TrashIcon } from './Icon';

interface RemainingItemsProps {
  items: ElementItem[];
  onAddItemClick: () => void;
  onDeleteItem: (id: number) => void;
  onRevertList: () => void;
}

export const RemainingItems: React.FC<RemainingItemsProps> = ({ items, onAddItemClick, onDeleteItem, onRevertList }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Mobile Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden fixed top-4 left-4 z-50 p-2 bg-gradient-to-br from-[#333333] to-[#1A1A1A] rounded-full border border-[#C0C0C0] shadow-lg"
        aria-label="Toggle remaining items list"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-[#E0E0E0]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
        </svg>
      </button>

      {/* Item List */}
      <div className={`fixed top-0 left-0 h-full md:h-auto md:max-h-[calc(100vh-2rem)] z-40 p-4 md:p-6 transition-transform duration-300 ease-in-out 
        ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0`}>
        <div className="bg-[#121212] bg-opacity-80 backdrop-blur-sm border border-[#C0C0C0] rounded-lg shadow-2xl shadow-black/50 p-4 w-48">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-bold text-[#E0E0E0] tracking-wider">
              ОСТАВШИЕСЯ ({items.length})
            </h2>
            <div className="flex items-center gap-2">
              <button 
                onClick={onRevertList} 
                className="text-[#C0C0C0] hover:text-white transition-colors duration-200"
                aria-label="Revert list to initial state"
              >
                <RevertIcon className="w-5 h-5" />
              </button>
              <button 
                onClick={onAddItemClick} 
                className="text-[#C0C0C0] hover:text-white transition-colors duration-200"
                aria-label="Add new item"
              >
                <PlusIcon className="w-6 h-6" />
              </button>
            </div>
          </div>
          <ul className="space-y-2 max-h-[70vh] overflow-y-auto pr-2">
            {items.map((item) => (
              <li key={item.id} className="group flex items-center justify-between p-2 rounded-md transition-colors duration-300 animate-fade-in">
                 <style>{`
                    @keyframes fade-in {
                        from { opacity: 0; transform: translateX(-10px); }
                        to { opacity: 1; transform: translateX(0); }
                    }
                    .animate-fade-in { animation: fade-in 0.5s ease-out forwards; }
                 `}</style>
                <div className="flex items-center min-w-0">
                  <GemIcon className="w-5 h-5 text-[#A9A9A9] mr-3 shrink-0" />
                  <span className="text-[#C0C0C0] text-sm truncate">{item.name}</span>
                </div>
                 <button 
                    onClick={(e) => {
                        e.stopPropagation();
                        onDeleteItem(item.id)
                    }} 
                    className="ml-2 text-red-500/70 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                    aria-label={`Delete ${item.name}`}
                 >
                    <TrashIcon className="w-4 h-4" />
                 </button>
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