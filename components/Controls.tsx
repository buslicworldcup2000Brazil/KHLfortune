import React from 'react';
import { GearIcon } from './Icon';

interface ControlsProps {
  onSpin: () => void;
  onReset: () => void;
  onSettingsClick: () => void;
  isSpinning: boolean;
  canSpin: boolean;
}

export const Controls: React.FC<ControlsProps> = ({ onSpin, onReset, onSettingsClick, isSpinning, canSpin }) => {
  return (
    <>
      <div className="absolute top-4 right-4 z-20 flex items-center gap-2">
         <button
          onClick={onSettingsClick}
          className="p-2 bg-transparent border border-[#A9A9A9] text-[#A9A9A9] rounded-full hover:bg-[#A9A9A9] hover:text-[#121212] transition-colors duration-300"
          aria-label="Open settings"
        >
          <GearIcon className="w-5 h-5"/>
        </button>
        <button
          onClick={onReset}
          className="px-4 py-2 text-sm bg-transparent border border-[#A9A9A9] text-[#A9A9A9] rounded-md hover:bg-[#A9A9A9] hover:text-[#121212] transition-colors duration-300"
        >
          СБРОС
        </button>
      </div>
      <div className="mt-8 flex justify-center">
        <button
          onClick={onSpin}
          disabled={isSpinning || !canSpin}
          aria-disabled={isSpinning || !canSpin}
          className={`relative w-32 h-32 rounded-full font-bold text-2xl tracking-widest
            bg-gradient-to-br from-[#E0E0E0] via-[#C0C0C0] to-[#A9A9A9] 
            text-[#1A1A1A] shadow-[0_0_15px_#C0C0C0]
            transition-all duration-300 ease-in-out
            hover:shadow-[0_0_25px_#FFFFFF] hover:scale-105
            active:scale-95
            disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none disabled:scale-100`}
        >
          {isSpinning && (
            <div className="absolute inset-0 rounded-full border-4 border-t-transparent border-white/50 animate-spin"></div>
          )}
          СПИН
        </button>
      </div>
    </>
  );
};
