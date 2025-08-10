'use client';

import { Card } from '@/app/components/ui/card';
import { useState, useEffect } from 'react';
import type { Position } from '@/app/types/game';

interface StatsMonitorProps {
  snakePosition: Position;
  score: number;
}

export const StatsMonitor = ({ snakePosition, score }: StatsMonitorProps) => {
  const [fps, setFps] = useState<number>(0);
  const [isMobile, setIsMobile] = useState<boolean>(false);

  useEffect(() => {
    const checkMobile = (): void => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    let frameCount = 0;
    let lastTime = performance.now();
    let animationId: number;

    const updateFPS = (): void => {
      frameCount++;
      const currentTime = performance.now();
      
      if (currentTime - lastTime >= 1000) {
        setFps(Math.round((frameCount * 1000) / (currentTime - lastTime)));
        frameCount = 0;
        lastTime = currentTime;
      }
      
      animationId = requestAnimationFrame(updateFPS);
    };

    animationId = requestAnimationFrame(updateFPS);
    return () => cancelAnimationFrame(animationId);
  }, []);

  return (
    <Card className={`fixed top-4 right-4 z-20 bg-gray-800/90 border-gray-600 ${
      isMobile ? 'text-xs p-2' : 'text-sm p-3'
    }`}>
      <div className="space-y-1 text-gray-300">
        <div className="text-emerald-400 font-semibold">Stats</div>
        <div>FPS: <span className="text-white">{fps}</span></div>
        <div>Mobile: <span className="text-white">{isMobile ? 'true' : 'false'}</span></div>
        <div>Position: <span className="text-white">({snakePosition.x}, {snakePosition.y})</span></div>
        <div>Score: <span className="text-white">{score}</span></div>
      </div>
    </Card>
  );
};