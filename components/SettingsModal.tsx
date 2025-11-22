import React, { useState, useEffect } from 'react';

export interface Settings {
    spinDuration: number;
    selectMode: 'discard' | 'select';
    autoSpin: boolean;
}

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentSettings: Settings;
  onSave: (settings: Settings) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose, currentSettings, onSave }) => {
  const [settings, setSettings] = useState<Settings>(currentSettings);

  useEffect(() => {
    setSettings(currentSettings);
  }, [currentSettings, isOpen]);

  const handleSave = () => {
    onSave(settings);
  };

  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 animate-fade-in-fast"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="settings-title"
    >
        <style>{`.animate-fade-in-fast { animation: fadeIn 0.3s ease-out forwards; } @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }`}</style>
      <div 
        className="bg-[#1A1A1A] border border-[#C0C0C0] rounded-lg shadow-2xl p-6 w-full max-w-sm m-4"
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="settings-title" className="text-2xl font-bold text-[#E0E0E0] mb-6 text-center">Настройки</h2>
        
        <div className="space-y-6">
            {/* Spin Duration */}
            <div>
                <label htmlFor="spinDuration" className="block text-sm font-medium text-[#A9A9A9] mb-2">
                    Длительность спина: {settings.spinDuration} сек.
                </label>
                <input
                    type="range"
                    id="spinDuration"
                    min="3"
                    max="120"
                    step="1"
                    value={settings.spinDuration}
                    onChange={(e) => setSettings(s => ({...s, spinDuration: parseInt(e.target.value, 10)}))}
                    className="w-full h-2 bg-[#333] rounded-lg appearance-none cursor-pointer accent-[#C0C0C0]"
                />
            </div>

            {/* Select Mode */}
            <fieldset>
                <legend className="block text-sm font-medium text-[#A9A9A9] mb-2">Режим выбора</legend>
                <div className="flex gap-4">
                    <div className="flex-1">
                        <input type="radio" id="modeDiscard" name="selectMode" value="discard" checked={settings.selectMode === 'discard'} onChange={(e) => setSettings(s => ({...s, selectMode: e.target.value as any}))} className="hidden peer"/>
                        <label htmlFor="modeDiscard" className="block p-3 text-center border rounded-md cursor-pointer transition-colors border-[#333] text-[#A9A9A9] peer-checked:border-[#C0C0C0] peer-checked:text-white peer-checked:bg-[#121212]">
                            Выкинуть
                        </label>
                    </div>
                     <div className="flex-1">
                        <input type="radio" id="modeSelect" name="selectMode" value="select" checked={settings.selectMode === 'select'} onChange={(e) => setSettings(s => ({...s, selectMode: e.target.value as any}))} className="hidden peer"/>
                        <label htmlFor="modeSelect" className="block p-3 text-center border rounded-md cursor-pointer transition-colors border-[#333] text-[#A9A9A9] peer-checked:border-[#C0C0C0] peer-checked:text-white peer-checked:bg-[#121212]">
                            Выбрать
                        </label>
                    </div>
                </div>
            </fieldset>

            {/* Auto Spin */}
            <div className="flex items-center justify-between pt-2">
              <label htmlFor="autoSpinToggle" className="text-sm font-medium text-[#A9A9A9]">
                  Автоспин
              </label>
              <button
                  id="autoSpinToggle"
                  role="switch"
                  aria-checked={settings.autoSpin}
                  onClick={() => setSettings(s => ({...s, autoSpin: !s.autoSpin}))}
                  className={`relative inline-flex items-center h-6 rounded-full w-11 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#1A1A1A] focus:ring-[#C0C0C0] ${settings.autoSpin ? 'bg-[#C0C0C0]' : 'bg-[#333]'}`}
              >
                  <span
                      className={`inline-block w-4 h-4 transform bg-white rounded-full transition-transform duration-300 ${settings.autoSpin ? 'translate-x-6' : 'translate-x-1'}`}
                  />
              </button>
            </div>
        </div>

        <div className="flex justify-end gap-4 mt-8">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm text-[#A9A9A9] rounded-md hover:bg-[#333333] transition-colors">
                Отмена
            </button>
            <button type="button" onClick={handleSave} className="px-6 py-2 text-sm font-semibold bg-gradient-to-br from-[#E0E0E0] to-[#A9A9A9] text-[#1A1A1A] rounded-md hover:scale-105 transition-transform">
                Сохранить
            </button>
        </div>
      </div>
    </div>
  );
};