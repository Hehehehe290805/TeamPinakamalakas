'use client';

import { Button } from '@/app/components/ui/button';
import { useState, useEffect } from 'react';
import type { Direction } from '@/app/types/game';

interface MobileControlsProps {
  onDirectionChange: (direction: Direction) => void;
  isPlaying: boolean;
}

export const MobileControls = ({ onDirectionChange, isPlaying }: MobileControlsProps) => {
  const [isMobile, setIsMobile] = useState<boolean>(false);

  useEffect(() => {
    const checkMobile = (): void => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  if (!isMobile || !isPlaying) return null;

  const handleDirectionPress = (direction: Direction): void => {
    onDirectionChange(direction);
  };

  return (
    <div className="fixed bottom-4 left-1/2 transform -translate-x-1/2 z-30">
      <div className="flex flex-col items-center gap-2">
        {/* Up button */}
        <Button
          onTouchStart={(e) => {
            e.preventDefault();
            handleDirectionPress('UP');
          }}
          onClick={() => handleDirectionPress('UP')}
          className="w-12 h-12 bg-gray-800/90 hover:bg-gray-700/90 border border-gray-600 text-white font-bold text-lg"
          size="sm"
        >
          ↑
        </Button>
        
        {/* Middle row with left and right */}
        <div className="flex gap-2">
          <Button
            onTouchStart={(e) => {
              e.preventDefault();
              handleDirectionPress('LEFT');
            }}
            onClick={() => handleDirectionPress('LEFT')}
            className="w-12 h-12 bg-gray-800/90 hover:bg-gray-700/90 border border-gray-600 text-white font-bold text-lg"
            size="sm"
          >
            ←
          </Button>
          
          <Button
            onTouchStart={(e) => {
              e.preventDefault();
              handleDirectionPress('RIGHT');
            }}
            onClick={() => handleDirectionPress('RIGHT')}
            className="w-12 h-12 bg-gray-800/90 hover:bg-gray-700/90 border border-gray-600 text-white font-bold text-lg"
            size="sm"
          >
            →
          </Button>
        </div>
        
        {/* Down button */}
        <Button
          onTouchStart={(e) => {
            e.preventDefault();
            handleDirectionPress('DOWN');
          }}
          onClick={() => handleDirectionPress('DOWN')}
          className="w-12 h-12 bg-gray-800/90 hover:bg-gray-700/90 border border-gray-600 text-white font-bold text-lg"
          size="sm"
        >
          ↓
        </Button>
      </div>
    </div>
  );
};