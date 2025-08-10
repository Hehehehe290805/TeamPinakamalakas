'use client';
import { useEffect, useState } from 'react'

import { useGameState } from '@/app/hooks/useGameState';
import { useGameLoop } from '@/app/hooks/useGameLoop';
import { useKeyboard } from '@/app/hooks/useKeyboard';
import { GameBoard } from '@/app/components/GameBoard';
import { ScoreDisplay } from '@/app/components/ScoreDisplay';
import { GameControls } from '@/app/components/GameControls';
import { ControlBox } from '@/app/components/ControlBox';
import { StatsMonitor } from '@/app/components/StatsMonitor';
import { MobileControls } from '@/app/components/MobileControls';
import { SnakeColorSelector } from '@/app/components/SnakeColorSelector';

import type { SnakeColor } from '@/app/types/game';

import { sdk } from '@farcaster/miniapp-sdk'

export default function SerpentHarvest(): JSX.Element {
  const [showColorSelector, setShowColorSelector] = useState<boolean>(true);
  const [selectedColor, setSelectedColor] = useState<SnakeColor>('green');

  useEffect(() => {
    const initializeFarcaster = async () => {
      try {
        await new Promise(resolve => setTimeout(resolve, 100))
        
        if (document.readyState !== 'complete') {
          await new Promise(resolve => {
            if (document.readyState === 'complete') {
              resolve(void 0)
            } else {
              window.addEventListener('load', () => resolve(void 0), { once: true })
            }
          })
        }
        
        await sdk.actions.ready()
        console.log('Farcaster SDK initialized successfully - app fully loaded')
      } catch (error) {
        console.error('Failed to initialize Farcaster SDK:', error)
        setTimeout(async () => {
          try {
            await sdk.actions.ready()
            console.log('Farcaster SDK initialized on retry')
          } catch (retryError) {
            console.error('Farcaster SDK retry failed:', retryError)
          }
        }, 1000)
      }
    }

    initializeFarcaster()
  }, [])

  const {
    gameState,
    moveSnake,
    changeDirection,
    startGame,
    pauseGame,
    resetGame,
    getCurrentSpeed,
    GRID_SIZE,
  } = useGameState();

  const gameSpeed = getCurrentSpeed();

  useGameLoop(gameState.isPlaying, moveSnake, gameSpeed);

  useKeyboard(
    changeDirection,
    () => {
      if (showColorSelector) {
        handleStartGame();
      } else {
        startGame();
      }
    },
    pauseGame,
    resetGame,
    gameState.isPlaying
  );

  const handleColorSelect = (color: SnakeColor) => {
    setSelectedColor(color);
  };

  const handleStartGame = () => {
    setShowColorSelector(false);
    startGame(selectedColor);
  };

  const handleResetGame = () => {
    resetGame();
    setShowColorSelector(true);
  };

  // Show color selector screen
  if (showColorSelector) {
    return (
      <main className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white relative overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 to-red-500/20" />
          <div className="absolute inset-0" style={{
            backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(120, 119, 198, 0.3) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255, 119, 198, 0.3) 0%, transparent 50%), radial-gradient(circle at 40% 80%, rgba(120, 219, 255, 0.3) 0%, transparent 50%)',
          }} />
        </div>

        {/* Color Selection Screen */}
        <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-4 space-y-6">
          {/* Title */}
          <div className="text-center mb-4">
            <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-emerald-400 via-green-300 to-emerald-600 bg-clip-text text-transparent mb-2">
              Serpent Harvest
            </h1>
            <p className="text-gray-400 text-lg">
              Enhanced with Power-ups & Obstacles!
            </p>
          </div>

          {/* Color Selector */}
          <SnakeColorSelector
            selectedColor={selectedColor}
            onColorSelect={handleColorSelect}
            onStartGame={handleStartGame}
          />

          {/* New Features Info */}
          <div className="max-w-2xl text-center space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
                <h3 className="font-bold text-emerald-400 mb-2">🔥 New Power-ups</h3>
                <div className="space-y-1 text-gray-300">
                  <div>🟠 Orange: 2x Speed Boost</div>
                  <div>🔵 Blue: Slow & Steady</div>
                  <div>⭐ Gold: Risk ±5 Points</div>
                </div>
              </div>
              <div className="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
                <h3 className="font-bold text-red-400 mb-2">⚡ Dynamic Gameplay</h3>
                <div className="space-y-1 text-gray-300">
                  <div>🍎 Fruits have limited lifespans</div>
                  <div>🧱 Obstacles appear every 10s</div>
                  <div>🎯 Power-ups spawn randomly</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/20 to-red-500/20" />
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(120, 119, 198, 0.3) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255, 119, 198, 0.3) 0%, transparent 50%), radial-gradient(circle at 40% 80%, rgba(120, 219, 255, 0.3) 0%, transparent 50%)',
        }} />
      </div>

      {/* Control Box */}
      <ControlBox />

      {/* Stats Monitor */}
      <StatsMonitor 
        snakePosition={gameState.snake[0] || { x: 0, y: 0 }}
        score={gameState.score}
      />

      {/* Active Power-up Indicator */}
      {gameState.activePowerUp && (
        <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-20 bg-black/80 px-4 py-2 rounded-lg border border-gray-600">
          <div className="flex items-center gap-2">
            <span className="text-lg">
              {gameState.activePowerUp.type === 'orange' ? '🟠' : '🔵'}
            </span>
            <span className="text-sm font-medium text-white">
              {gameState.activePowerUp.type === 'orange' ? '2x Speed!' : '0.5x Speed!'}
            </span>
            <div className="w-16 h-2 bg-gray-700 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-emerald-400 to-green-400 transition-all duration-100"
                style={{
                  width: `${Math.max(0, 100 - ((Date.now() - gameState.activePowerUp.startTime) / gameState.activePowerUp.duration) * 100)}%`
                }}
              />
            </div>
          </div>
        </div>
      )}

      {/* Game Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-4 space-y-6">
        {/* Title */}
        <div className="text-center mb-4">
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-emerald-400 via-green-300 to-emerald-600 bg-clip-text text-transparent mb-2">
            Serpent Harvest
          </h1>
          <p className="text-gray-400 text-lg">
            Collect fruits and avoid obstacles • Power-ups change everything!
          </p>
        </div>

        {/* Game Board */}
        <div className="relative">
          <GameBoard
            snake={gameState.snake}
            fruits={gameState.fruits}
            obstacles={gameState.obstacles}
            gridSize={GRID_SIZE}
            isGameOver={gameState.isGameOver}
            snakeColor={gameState.snakeColor}
          />
          
          {!gameState.isPlaying && !gameState.isGameOver && (
            <div className="absolute inset-0 bg-black/60 flex items-center justify-center rounded-lg">
              <div className="text-center">
                <div className="text-2xl font-bold text-emerald-400 mb-2">
                  🐍 Ready to Play? 🍎
                </div>
                <div className="text-gray-300">
                  Use WASD to move your snake
                </div>
              </div>
            </div>
          )}
          
          {gameState.isGameOver && (
            <div className="absolute inset-0 bg-black/80 flex items-center justify-center rounded-lg">
              <div className="text-center">
                <div className="text-3xl font-bold text-red-400 mb-2">
                  {gameState.applesCollected >= 10 ? '🎉 Victory! 🎉' : '💀 Game Over 💀'}
                </div>
                <div className="text-gray-300 mb-4">
                  {gameState.applesCollected >= 10 
                    ? 'You collected all 10 apples!' 
                    : 'Better luck next time!'}
                </div>
                <div className="text-sm text-gray-400">
                  Press R or click Reset to play again
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Score Display */}
        <ScoreDisplay
          score={gameState.score}
          applesCollected={gameState.applesCollected}
          maxLength={gameState.maxLength}
          isGameOver={gameState.isGameOver}
        />

        {/* Game Controls */}
        <GameControls
          isPlaying={gameState.isPlaying}
          isGameOver={gameState.isGameOver}
          onStart={() => startGame()}
          onPause={pauseGame}
          onReset={handleResetGame}
        />

        {/* Game Info */}
        <div className="text-center text-sm text-gray-500 max-w-md">
          <p className="mb-2">
            🎯 Objective: Collect 10 apples to win! Watch out for power-ups and obstacles.
          </p>
          <p>
            ⚠️ Fruits disappear after 4-5 seconds. Obstacles appear every 10 seconds for 5 seconds!
          </p>
        </div>
      </div>

      {/* Mobile Controls */}
      <MobileControls
        onDirectionChange={changeDirection}
        isPlaying={gameState.isPlaying}
      />
    </main>
  );
}