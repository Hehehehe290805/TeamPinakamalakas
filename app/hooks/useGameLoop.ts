'use client';

import { useEffect, useRef, useCallback } from 'react';

export const useGameLoop = (
  isPlaying: boolean,
  moveSnake: () => void,
  speed: number = 150
) => {
  const gameLoopRef = useRef<number>();
  const lastTimeRef = useRef<number>(0);

  const gameLoop = useCallback((timestamp: number) => {
    if (timestamp - lastTimeRef.current >= speed) {
      moveSnake();
      lastTimeRef.current = timestamp;
    }
    
    if (isPlaying) {
      gameLoopRef.current = requestAnimationFrame(gameLoop);
    }
  }, [isPlaying, moveSnake, speed]);

  useEffect(() => {
    if (isPlaying) {
      lastTimeRef.current = performance.now();
      gameLoopRef.current = requestAnimationFrame(gameLoop);
    } else {
      if (gameLoopRef.current) {
        cancelAnimationFrame(gameLoopRef.current);
      }
    }

    return () => {
      if (gameLoopRef.current) {
        cancelAnimationFrame(gameLoopRef.current);
      }
    };
  }, [isPlaying, gameLoop]);
};