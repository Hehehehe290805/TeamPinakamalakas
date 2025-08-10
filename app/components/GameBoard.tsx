'use client';

import type { Position, Fruit, Obstacle, SnakeColor } from '@/app/types/game';

interface GameBoardProps {
  snake: Position[];
  fruits: Fruit[];
  obstacles: Obstacle[];
  gridSize: number;
  isGameOver: boolean;
  snakeColor: SnakeColor;
}

const getSnakeColors = (color: SnakeColor, isGameOver: boolean) => {
  const colors = {
    green: {
      head: isGameOver ? 'bg-red-500' : 'bg-emerald-400 shadow-emerald-400/50',
      body: isGameOver ? 'bg-red-400' : 'bg-emerald-500',
    },
    red: {
      head: isGameOver ? 'bg-red-800' : 'bg-red-500 shadow-red-500/50',
      body: isGameOver ? 'bg-red-700' : 'bg-red-600',
    },
    yellow: {
      head: isGameOver ? 'bg-red-500' : 'bg-yellow-400 shadow-yellow-400/50',
      body: isGameOver ? 'bg-red-400' : 'bg-yellow-500',
    },
    blue: {
      head: isGameOver ? 'bg-red-500' : 'bg-blue-400 shadow-blue-400/50',
      body: isGameOver ? 'bg-red-400' : 'bg-blue-500',
    },
    purple: {
      head: isGameOver ? 'bg-red-500' : 'bg-purple-400 shadow-purple-400/50',
      body: isGameOver ? 'bg-red-400' : 'bg-purple-500',
    },
    pink: {
      head: isGameOver ? 'bg-red-500' : 'bg-pink-400 shadow-pink-400/50',
      body: isGameOver ? 'bg-red-400' : 'bg-pink-500',
    },
  };
  
  return colors[color];
};

const getFruitStyles = (type: string) => {
  const styles = {
    apple: 'bg-red-500 shadow-red-500/50 animate-pulse',
    orange: 'bg-orange-500 shadow-orange-500/50 animate-pulse',
    blue: 'bg-blue-500 shadow-blue-500/50 animate-pulse',
    gold: 'bg-yellow-400 shadow-yellow-400/50 animate-pulse',
  };
  
  return styles[type as keyof typeof styles] || styles.apple;
};

const getFruitEmoji = (type: string) => {
  const emojis = {
    apple: '🍎',
    orange: '🟠', // Speed up
    blue: '🔵',   // Slow down
    gold: '⭐',   // Random +/-5
  };
  
  return emojis[type as keyof typeof emojis] || '🍎';
};

export const GameBoard = ({ snake, fruits, obstacles, gridSize, isGameOver, snakeColor }: GameBoardProps) => {
  const snakeColors = getSnakeColors(snakeColor, isGameOver);
  const currentObstacles = obstacles.flatMap(obs => obs.positions);

  const renderCell = (x: number, y: number): React.ReactNode => {
    const isSnakeHead = snake[0]?.x === x && snake[0]?.y === y;
    const isSnakeBody = snake.slice(1).some(segment => segment.x === x && segment.y === y);
    const fruit = fruits.find(f => f.position.x === x && f.position.y === y);
    const isObstacle = currentObstacles.some(obs => obs.x === x && obs.y === y);

    let cellClasses = 'aspect-square border border-gray-700 transition-all duration-75 relative flex items-center justify-center';
    let content: React.ReactNode = null;
    
    if (isSnakeHead) {
      cellClasses += ` ${snakeColors.head} shadow-md`;
    } else if (isSnakeBody) {
      cellClasses += ` ${snakeColors.body}`;
    } else if (fruit) {
      cellClasses += ` ${getFruitStyles(fruit.type)} shadow-md`;
      content = (
        <span className="text-xs">
          {getFruitEmoji(fruit.type)}
        </span>
      );
    } else if (isObstacle) {
      cellClasses += ' bg-gray-600 shadow-md shadow-gray-600/50';
      content = (
        <span className="text-xs text-white">🧱</span>
      );
    } else {
      cellClasses += ' bg-gray-900';
    }

    return (
      <div
        key={`${x}-${y}`}
        className={cellClasses}
      >
        {content}
      </div>
    );
  };

  return (
    <div className="relative">
      {/* Game Board */}
      <div 
        className="game-board bg-black border-2 border-gray-700 p-2 rounded-lg shadow-2xl relative"
        style={{
          display: 'grid',
          gridTemplateColumns: `repeat(${gridSize}, 1fr)`,
          gridTemplateRows: `repeat(${gridSize}, 1fr)`,
          width: 'min(90vw, 500px)',
          height: 'min(90vw, 500px)',
          maxWidth: '500px',
          maxHeight: '500px',
        }}
      >
        {Array.from({ length: gridSize }, (_, y) =>
          Array.from({ length: gridSize }, (_, x) => renderCell(x, y))
        )}
      </div>

      {/* Power-up Legend */}
      <div className="absolute -right-32 top-0 hidden lg:block bg-gray-800 p-3 rounded-lg border border-gray-600">
        <h4 className="text-sm font-bold text-white mb-2">Power-ups</h4>
        <div className="space-y-1 text-xs text-gray-300">
          <div className="flex items-center gap-2">
            <span>🟠</span>
            <span>2x Speed</span>
          </div>
          <div className="flex items-center gap-2">
            <span>🔵</span>
            <span>0.5x Speed</span>
          </div>
          <div className="flex items-center gap-2">
            <span>⭐</span>
            <span>±5 Points</span>
          </div>
          <div className="flex items-center gap-2">
            <span>🧱</span>
            <span>Obstacle</span>
          </div>
        </div>
      </div>
    </div>
  );
};