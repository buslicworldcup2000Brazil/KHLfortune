
import React, { useMemo, useState, useEffect } from 'react';
import type { ElementItem } from '../types';
import { ITEM_HEIGHT } from '../constants';
import { GemIcon } from './Icon';

interface FortuneWheelProps {
  items: ElementItem[];
  spinToIndex: number | null;
  isSpinning: boolean;
  onSpinEnd: () => void;
  spinDuration: number;
}

export const FortuneWheel: React.FC<FortuneWheelProps> = ({ items, spinToIndex, isSpinning, onSpinEnd, spinDuration }) => {
  const [transform, setTransform] = useState<string | undefined>(undefined);

  const repeatedItems = useMemo(() => {
    if (items.length === 0) return [];
    const base = items;
    let repeated = [];
    // Ensure the list is long enough for seamless looping
    const repeatCount = Math.max(10, Math.ceil(400 / base.length));
    for(let i=0; i<repeatCount; i++){
        repeated.push(...base);
    }
    return repeated;
  }, [items]);

  useEffect(() => {
    if (isSpinning && spinToIndex !== null && items.length > 0) {
      // 1. Find a target index in a repetition block near the middle of the list.
      // This allows the wheel to look like it's spinning from a natural position.
      const middleIndex = Math.floor(repeatedItems.length / 2);
      const startOfMiddleBlock = middleIndex - (middleIndex % items.length);
      const absoluteSpinToIndex = startOfMiddleBlock + spinToIndex;

      // 2. Calculate the exact translateY to center the item.
      // Viewport center is 150px (300px height / 2).
      // Item center is its top position (index * height) + half its height.
      const viewportCenterY = 300 / 2;
      const itemCenterInItem = ITEM_HEIGHT / 2;
      const targetItemCenterY = absoluteSpinToIndex * ITEM_HEIGHT + itemCenterInItem;
      const finalPosition = viewportCenterY - targetItemCenterY;

      // 3. Add several full rotations for the visual spinning effect.
      const lapsOffset = items.length * ITEM_HEIGHT * 5;
      const finalTransformValue = finalPosition - lapsOffset;
      
      // 4. Use a timeout to ensure the browser registers the state change before animating.
      const timer = setTimeout(() => {
        setTransform(`translateY(${finalTransformValue}px)`);
      }, 10);

      return () => clearTimeout(timer);
    } else {
      // Reset transform when not spinning to let the idle animation take over.
      setTransform(undefined);
    }
  }, [isSpinning, spinToIndex, items, repeatedItems]);


  return (
    <div className="relative w-full max-w-[400px] h-[300px] flex items-center justify-center overflow-hidden">
      {/* Central Selection Zone Styling */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-[100px] bg-gradient-to-b from-[#121212] via-[#121212]/90 to-transparent backdrop-blur-sm"></div>
        <div className="absolute bottom-0 left-0 w-full h-[100px] bg-gradient-to-t from-[#121212] via-[#121212]/90 to-transparent backdrop-blur-sm"></div>
        <div className="absolute inset-0 border-y-2 border-[#E0E0E0] shadow-[0_0_20px_rgba(224,224,224,0.3)_inset]"></div>
        <div className="absolute inset-y-0 inset-x-2 border-y border-[#C0C0C0]"></div>
      </div>

      {/* Wheel Items */}
      <div
        key={isSpinning ? 'spinning' : 'idle'}
        className={`absolute top-0 left-0 w-full ${!isSpinning && items.length > 0 ? 'animate-idle-scroll' : ''}`}
        // FIX: Cast style object to React.CSSProperties to allow for CSS custom properties.
        style={{
          '--item-count': items.length,
          '--item-height': `${ITEM_HEIGHT}px`,
          transform: transform,
          transition: isSpinning ? `transform ${spinDuration}s cubic-bezier(0.25, 0.1, 0.2, 1)` : 'none',
        } as React.CSSProperties}
        onTransitionEnd={onSpinEnd}
      >
        {repeatedItems.map((item, index) => (
          <div
            key={`${item.id}-${index}`}
            className="w-full h-[100px] flex items-center justify-center text-2xl font-bold"
            style={{ height: `${ITEM_HEIGHT}px` }}
          >
            <div className={`flex items-center p-4 rounded-lg transition-all duration-300 text-slate-500`}>
               <GemIcon className="w-8 h-8 mr-4" />
               <span>{item.name}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
