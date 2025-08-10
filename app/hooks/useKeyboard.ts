'use client';

import { useEffect } from 'react';
import type { Direction } from '@/app/types/game';

export const useKeyboard = (
  onDirectionChange: (direction: Direction) => void,
  onStartGame: () => void,
  onPauseGame: () => void,
  onResetGame: () => void,
  isPlaying: boolean
) => {
  useEffect(() => {
    const handleKeyPress = (event: KeyboardEvent) => {
      const key = event.key.toLowerCase();

      // Prevent default behavior for game keys
      if (['w', 'a', 's', 'd', ' ', 'enter', 'escape'].includes(key)) {
        event.preventDefault();
      }

      // Movement controls (WASD)
      if (isPlaying) {
        switch (key) {
          case 'w':
          case 'arrowup':
            onDirectionChange('UP');
            break;
          case 's':
          case 'arrowdown':
            onDirectionChange('DOWN');
            break;
          case 'a':
          case 'arrowleft':
            onDirectionChange('LEFT');
            break;
          case 'd':
          case 'arrowright':
            onDirectionChange('RIGHT');
            break;
          case ' ':
          case 'escape':
            onPauseGame();
            break;
        }
      }

      // Global controls
      if (!isPlaying) {
        switch (key) {
          case ' ':
          case 'enter':
            onStartGame();
            break;
          case 'r':
            onResetGame();
            break;
        }
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [onDirectionChange, onStartGame, onPauseGame, onResetGame, isPlaying]);
};