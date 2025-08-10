'use client';

import { Card } from '@/app/components/ui/card';
import { useState, useEffect } from 'react';

export const ControlBox = () => {
  const [isVisible, setIsVisible] = useState<boolean>(true);
  const [isMobile, setIsMobile] = useState<boolean>(false);

  useEffect(() => {
    const checkMobile = (): void => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    // Auto-hide after 5 seconds on desktop
    if (!isMobile) {
      const timer = setTimeout(() => setIsVisible(false), 5000);
      return () => {
        clearTimeout(timer);
        window.removeEventListener('resize', checkMobile);
      };
    }
    
    return () => window.removeEventListener('resize', checkMobile);
  }, [isMobile]);

  if (!isVisible && !isMobile) return null;

  return (
    <Card className={`fixed z-20 p-2 bg-gray-800/90 border-gray-600 text-xs ${
      isMobile ? 'top-2 left-2' : 'top-4 left-1/2 transform -translate-x-1/2'
    }`}>
      <div className="space-y-1 text-gray-300">
        <div className="font-semibold text-white mb-1">Controls:</div>
        <div>W - Move Up</div>
        <div>A - Move Left</div>
        <div>S - Move Down</div>
        <div>D - Move Right</div>
        <div>SPACE - Start/Pause</div>
        <div>R - Reset Game</div>
      </div>
      
      {!isMobile && (
        <button
          onClick={() => setIsVisible(!isVisible)}
          className="text-xs text-gray-400 hover:text-white mt-2 w-full text-center"
        >
          {isVisible ? 'Hide' : 'Show'}
        </button>
      )}
    </Card>
  );
};