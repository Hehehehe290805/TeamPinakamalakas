'use client';

import { Button } from '@/app/components/ui/button';
import { Card } from '@/app/components/ui/card';

interface GameControlsProps {
  isPlaying: boolean;
  isGameOver: boolean;
  onStart: () => void;
  onPause: () => void;
  onReset: () => void;
}

export const GameControls = ({
  isPlaying,
  isGameOver,
  onStart,
  onPause,
  onReset,
}: GameControlsProps) => {
  return (
    <Card className="p-4 bg-gray-900/90 border-gray-700">
      <div className="flex gap-2 justify-center">
        {!isPlaying && !isGameOver && (
          <Button 
            onClick={onStart}
            className="bg-emerald-600 hover:bg-emerald-700 text-white"
          >
            Start Game
          </Button>
        )}
        
        {isPlaying && (
          <Button 
            onClick={onPause}
            variant="outline"
            className="border-gray-600 text-gray-300 hover:bg-gray-800"
          >
            Pause
          </Button>
        )}
        
        <Button 
          onClick={onReset}
          variant="outline"
          className="border-gray-600 text-gray-300 hover:bg-gray-800"
        >
          Reset
        </Button>
      </div>
      
      <div className="text-center text-sm text-gray-400 mt-3">
        {!isPlaying && !isGameOver && 'Press SPACE or click Start to begin!'}
        {isPlaying && 'Use WASD keys to move • SPACE to pause'}
        {isGameOver && 'Press R to reset or click Reset to play again'}
      </div>
    </Card>
  );
};