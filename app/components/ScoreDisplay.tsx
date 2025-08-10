'use client';

import { Card } from '@/app/components/ui/card';

interface ScoreDisplayProps {
  score: number;
  applesCollected: number;
  maxLength: number;
  isGameOver: boolean;
}

export const ScoreDisplay = ({ 
  score, 
  applesCollected, 
  maxLength, 
  isGameOver 
}: ScoreDisplayProps) => {
  return (
    <Card className="p-4 bg-gray-900/90 border-gray-700 text-center">
      <div className="space-y-2">
        <div className="text-2xl font-bold text-emerald-400">
          Score: {score}
        </div>
        <div className="flex justify-between text-sm text-gray-300">
          <span>Apples: {applesCollected}/1000</span>
          <span>Length: {maxLength}</span>
        </div>
        {isGameOver && (
          <div className="text-lg font-bold text-red-400 mt-2">
            {applesCollected >= 1000 ? '🎉 Victory! 🎉' : 'Game Over!'}
          </div>
        )}
      </div>
    </Card>
  );
};