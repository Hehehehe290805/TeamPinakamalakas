'use client';

import type { SnakeColor } from '@/app/types/game';

interface SnakeColorSelectorProps {
  selectedColor: SnakeColor;
  onColorSelect: (color: SnakeColor) => void;
  onStartGame: () => void;
}

const colorOptions: { color: SnakeColor; name: string; bgClass: string; shadowClass: string }[] = [
  { color: 'green', name: 'Emerald', bgClass: 'bg-emerald-400 hover:bg-emerald-300', shadowClass: 'shadow-emerald-400/50' },
  { color: 'red', name: 'Crimson', bgClass: 'bg-red-500 hover:bg-red-400', shadowClass: 'shadow-red-500/50' },
  { color: 'yellow', name: 'Golden', bgClass: 'bg-yellow-400 hover:bg-yellow-300', shadowClass: 'shadow-yellow-400/50' },
  { color: 'blue', name: 'Azure', bgClass: 'bg-blue-400 hover:bg-blue-300', shadowClass: 'shadow-blue-400/50' },
  { color: 'purple', name: 'Violet', bgClass: 'bg-purple-400 hover:bg-purple-300', shadowClass: 'shadow-purple-400/50' },
  { color: 'pink', name: 'Rose', bgClass: 'bg-pink-400 hover:bg-pink-300', shadowClass: 'shadow-pink-400/50' },
];

export const SnakeColorSelector = ({ selectedColor, onColorSelect, onStartGame }: SnakeColorSelectorProps) => {
  return (
    <div className="bg-black/80 p-8 rounded-xl border border-gray-700 shadow-2xl max-w-md w-full">
      <h2 className="text-2xl font-bold text-center mb-6 bg-gradient-to-r from-emerald-400 to-green-300 bg-clip-text text-transparent">
        Choose Your Snake Color
      </h2>
      
      {/* Color Grid */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {colorOptions.map(({ color, name, bgClass, shadowClass }) => (
          <button
            key={color}
            onClick={() => onColorSelect(color)}
            className={`
              relative p-4 rounded-lg border-2 transition-all duration-200 group
              ${selectedColor === color 
                ? `border-white ${bgClass.split(' ')[0]} ${shadowClass} shadow-md` 
                : 'border-gray-600 bg-gray-800 hover:border-gray-500'
              }
            `}
          >
            {/* Color Preview Circle */}
            <div className={`
              w-8 h-8 rounded-full mx-auto mb-2 transition-all duration-200
              ${selectedColor === color 
                ? 'bg-white' 
                : `${bgClass.split(' ')[0]} group-hover:${bgClass.split(' ')[1] || bgClass.split(' ')[0]}`
              }
            `} />
            
            {/* Color Name */}
            <div className={`
              text-xs font-medium text-center
              ${selectedColor === color ? 'text-white' : 'text-gray-400 group-hover:text-gray-300'}
            `}>
              {name}
            </div>
            
            {/* Selection Indicator */}
            {selectedColor === color && (
              <div className="absolute top-1 right-1">
                <div className="w-3 h-3 bg-white rounded-full flex items-center justify-center">
                  <span className="text-xs">✓</span>
                </div>
              </div>
            )}
          </button>
        ))}
      </div>
      
      {/* Snake Preview */}
      <div className="mb-6">
        <h3 className="text-sm font-medium text-gray-400 mb-2 text-center">Preview</h3>
        <div className="flex justify-center items-center space-x-1">
          {[0, 1, 2].map((index) => {
            const option = colorOptions.find(opt => opt.color === selectedColor);
            const isHead = index === 0;
            return (
              <div
                key={index}
                className={`
                  w-6 h-6 rounded-sm border border-gray-600
                  ${isHead 
                    ? `${option?.bgClass.split(' ')[0]} ${option?.shadowClass} shadow-sm` 
                    : `${option?.bgClass.split(' ')[0]?.replace('400', '500') || 'bg-emerald-500'}`
                  }
                `}
              />
            );
          })}
        </div>
      </div>
      
      {/* Start Button */}
      <button
        onClick={onStartGame}
        className="w-full py-3 px-6 bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-500 hover:to-green-500 text-white font-bold rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl"
      >
        Start Game
      </button>
      
      {/* Instructions */}
      <div className="mt-4 text-xs text-gray-500 text-center">
        Select your favorite color and begin your serpent journey!
      </div>
    </div>
  );
};