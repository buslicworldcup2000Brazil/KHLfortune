import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { FortuneWheel } from './components/FortuneWheel';
import { RemainingItems } from './components/RemainingItems';
import { SelectedItemDisplay } from './components/SelectedItem';
import { Controls } from './components/Controls';
import { AddItemModal } from './components/AddItemModal';
import { SettingsModal, Settings } from './components/SettingsModal';
import { FinalItemModal } from './components/FinalItemModal';
import { INITIAL_ELEMENTS, ITEM_HEIGHT } from './constants';
import type { ElementItem } from './types';

const App: React.FC = () => {
  const [initialAllItems, setInitialAllItems] = useState<ElementItem[]>(INITIAL_ELEMENTS);
  const [allItems, setAllItems] = useState<ElementItem[]>(INITIAL_ELEMENTS);
  const [remainingItems, setRemainingItems] = useState<ElementItem[]>(INITIAL_ELEMENTS);
  const [selectedItem, setSelectedItem] = useState<ElementItem | null>(null);
  const [isSpinning, setIsSpinning] = useState(false);
  const [spinToIndex, setSpinToIndex] = useState<number | null>(null);
  const [spinResult, setSpinResult] = useState<ElementItem | null>(null);
  const [modalOpen, setModalOpen] = useState<'addItem' | 'settings' | null>(null);
  const [finalItem, setFinalItem] = useState<ElementItem | null>(null);
  const [settings, setSettings] = useState<Settings>({
    spinDuration: 8,
    selectMode: 'discard',
    autoSpin: false,
  });

  useEffect(() => {
    try {
      const savedAll = localStorage.getItem('fortuneRow-allItems');
      const savedRemaining = localStorage.getItem('fortuneRow-remainingItems');
      const savedSelected = localStorage.getItem('fortuneRow-selectedItem');
      const savedSettings = localStorage.getItem('fortuneRow-settings');

      const loadedAllItems = savedAll ? JSON.parse(savedAll) : INITIAL_ELEMENTS;
      setAllItems(loadedAllItems);
      setInitialAllItems(loadedAllItems); // Store the initial state

      if (savedRemaining) {
        setRemainingItems(JSON.parse(savedRemaining));
      } else {
        setRemainingItems(loadedAllItems);
      }
      
      if (savedSelected) setSelectedItem(JSON.parse(savedSelected));
      if (savedSettings) {
        const loadedSettings = JSON.parse(savedSettings);
        // Merge with defaults to ensure new settings like autoSpin are included
        setSettings(s => ({ ...s, ...loadedSettings }));
      }

    } catch (error) {
        console.error("Failed to load from localStorage", error);
        setAllItems(INITIAL_ELEMENTS);
        setRemainingItems(INITIAL_ELEMENTS);
        setSelectedItem(null);
    }
  }, []);

  useEffect(() => {
    try {
        localStorage.setItem('fortuneRow-allItems', JSON.stringify(allItems));
        localStorage.setItem('fortuneRow-remainingItems', JSON.stringify(remainingItems));
        localStorage.setItem('fortuneRow-selectedItem', JSON.stringify(selectedItem));
        localStorage.setItem('fortuneRow-settings', JSON.stringify(settings));
    } catch (error) {
        console.error("Failed to save to localStorage", error);
    }
  }, [allItems, remainingItems, selectedItem, settings]);

  useEffect(() => {
    if (selectedItem) {
      const timer = setTimeout(() => {
        setSelectedItem(null);
      }, 2500); 
      return () => clearTimeout(timer);
    }
  }, [selectedItem]);

  useEffect(() => {
    if (settings.selectMode === 'discard' && remainingItems.length === 1 && !isSpinning) {
      const timer = setTimeout(() => {
        setFinalItem(remainingItems[0]);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [remainingItems, settings.selectMode, isSpinning]);

  const handleSpin = useCallback(() => {
    if (isSpinning || remainingItems.length <= (settings.selectMode === 'discard' ? 1 : 0)) return;

    setSelectedItem(null);
    setIsSpinning(true);

    const randomIndex = Math.floor(Math.random() * remainingItems.length);
    const resultItem = remainingItems[randomIndex];

    setSpinResult(resultItem);
    setSpinToIndex(randomIndex);
  }, [isSpinning, remainingItems, settings.selectMode]);
  
  const canSpin = useMemo(() => remainingItems.length > (settings.selectMode === 'discard' ? 1 : 0), [remainingItems, settings.selectMode]);

  useEffect(() => {
    // Auto-spin logic
    if (settings.autoSpin && !isSpinning && spinResult && canSpin && !modalOpen && !finalItem) {
      const timer = setTimeout(() => {
        handleSpin();
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [isSpinning, spinResult, settings.autoSpin, canSpin, modalOpen, finalItem, handleSpin]);

  const handleReset = useCallback(() => {
    setIsSpinning(false);
    setSpinToIndex(null);
    setSelectedItem(null);
    setFinalItem(null);
    setRemainingItems(allItems);
    setSpinResult(null);
  }, [allItems]);

  const onSpinEnd = useCallback(() => {
    if (!isSpinning || !spinResult) return;
    
    setIsSpinning(false);
    setSelectedItem(spinResult);

    if (settings.selectMode === 'discard') {
        setRemainingItems(prev => prev.filter(item => item.id !== spinResult.id));
    }
  }, [isSpinning, spinResult, settings.selectMode]);

  const handleAddItem = (names: string[]) => {
    const newItems: ElementItem[] = names.map((name, index) => ({
      id: Date.now() + index,
      name,
      value: name.toLowerCase(),
    }));

    if (newItems.length === 0) {
      setModalOpen(null);
      return;
    }

    const newAllItems = [...allItems, ...newItems];
    setAllItems(newAllItems);
    setRemainingItems([...remainingItems, ...newItems]);
    setModalOpen(null);
  };
  
  const handleDeleteItem = (idToDelete: number) => {
    setAllItems(prev => prev.filter(item => item.id !== idToDelete));
    setRemainingItems(prev => prev.filter(item => item.id !== idToDelete));
  };

  const handleRevertList = useCallback(() => {
    if (window.confirm('Вы уверены, что хотите вернуть список к исходному состоянию? Все изменения в этом сеансе будут потеряны.')) {
      setAllItems(initialAllItems);
      setRemainingItems(initialAllItems);
    }
  }, [initialAllItems]);

  const handleSettingsChange = (newSettings: Settings) => {
    setSettings(newSettings);
    setModalOpen(null);
  }

  const idleScrollKeyframes = useMemo(() => {
    if (allItems.length === 0) return '';
    const totalHeight = allItems.length * ITEM_HEIGHT;
    return `
      @keyframes idle-scroll {
          0% { transform: translateY(calc(50% - var(--item-height) / 2)); }
          100% { transform: translateY(calc(50% - var(--item-height) / 2 - ${totalHeight}px)); }
      }
      .animate-idle-scroll {
          animation: idle-scroll ${allItems.length * 5}s linear infinite;
      }
    `;
  }, [allItems]);

  return (
    <div className="w-full min-h-screen bg-[#121212] text-white flex flex-col items-center justify-center p-4 overflow-hidden antialiased">
      <style>{`
        body {
          background-image: radial-gradient(#333333 1px, transparent 1px);
          background-size: 20px 20px;
        }
        ${idleScrollKeyframes}
      `}</style>
      
      <RemainingItems 
        items={remainingItems} 
        onAddItemClick={() => setModalOpen('addItem')}
        onDeleteItem={handleDeleteItem} 
        onRevertList={handleRevertList}
      />

      <main className="flex flex-col items-center justify-center flex-grow w-full">
        <FortuneWheel
          items={remainingItems}
          spinToIndex={spinToIndex}
          isSpinning={isSpinning}
          onSpinEnd={onSpinEnd}
          spinDuration={settings.spinDuration}
        />
        <Controls 
          onSpin={handleSpin}
          onReset={handleReset}
          onSettingsClick={() => setModalOpen('settings')}
          isSpinning={isSpinning}
          canSpin={canSpin}
        />
      </main>

      <SelectedItemDisplay 
        item={selectedItem} 
        onDismiss={() => setSelectedItem(null)} 
      />

      <AddItemModal 
        isOpen={modalOpen === 'addItem'}
        onClose={() => setModalOpen(null)}
        onAddItem={handleAddItem}
      />

      <SettingsModal
        isOpen={modalOpen === 'settings'}
        onClose={() => setModalOpen(null)}
        currentSettings={settings}
        onSave={handleSettingsChange}
      />

      <FinalItemModal
        item={finalItem}
        onClose={() => setFinalItem(null)}
      />
    </div>
  );
};

export default App;