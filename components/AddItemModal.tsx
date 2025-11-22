import React, { useState, useEffect } from 'react';

interface AddItemModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddItem: (names: string[]) => void;
}

export const AddItemModal: React.FC<AddItemModalProps> = ({ isOpen, onClose, onAddItem }) => {
  const [text, setText] = useState('');

  useEffect(() => {
    if (!isOpen) {
      setText('');
    }
  }, [isOpen]);

  const processAndSave = () => {
    if (text.trim()) {
      const names = text
        .split('\n')
        .map(line => line.trim())
        .filter(line => line !== '')
        .slice(0, 30);
      onAddItem(names);
    } else {
      onClose();
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    processAndSave();
  };
  
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && e.ctrlKey) {
        e.preventDefault();
        processAndSave();
    }
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in-fast"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-item-title"
    >
        <style>{`.animate-fade-in-fast { animation: fadeIn 0.3s ease-out forwards; } @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }`}</style>
      <div 
        className="bg-[#1A1A1A] border border-[#C0C0C0] rounded-lg shadow-2xl p-6 w-full max-w-sm m-4"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="add-item-title" className="text-2xl font-bold text-[#E0E0E0] mb-4 text-center">Добавить записи</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-2">
            <textarea
              id="itemNames"
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={handleKeyDown}
              className="w-full h-40 px-3 py-2 bg-[#121212] border border-[#333333] rounded-md text-white focus:outline-none focus:ring-2 focus:ring-[#C0C0C0] resize-none"
              placeholder="Введите записи, каждая с новой строки"
              required
              autoFocus
            />
          </div>
          <p className="text-xs text-[#A9A9A9] mb-4 text-center">
            Нажмите Enter для новой строки, Ctrl+Enter или кнопку 'Сохранить' для подтверждения
          </p>
          <div className="flex justify-end gap-4">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm text-[#A9A9A9] rounded-md hover:bg-[#333333] transition-colors">
              Отмена
            </button>
            <button type="submit" className="px-6 py-2 text-sm font-semibold bg-gradient-to-br from-[#E0E0E0] to-[#A9A9A9] text-[#1A1A1A] rounded-md hover:scale-105 transition-transform">
              Сохранить
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};