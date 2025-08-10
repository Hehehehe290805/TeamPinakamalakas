'use client';

import { useState, useCallback, useRef } from 'react';
import type { GameState, Direction, Position, Fruit, Obstacle, PowerUpType, SnakeColor, ActivePowerUp } from '@/app/types/game';

const GRID_SIZE = 20;
const INITIAL_SNAKE: Position[] = [{ x: 10, y: 10 }];
const INITIAL_DIRECTION: Direction = 'RIGHT';

const generateRandomPosition = (occupiedPositions: Position[]): Position => {
  let position: Position;
  do {
    position = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    };
  } while (occupiedPositions.some(pos => pos.x === position.x && pos.y === position.y));
  return position;
};

const generateRandomFruit = (occupiedPositions: Position[]): Fruit => {
  const now = Date.now();
  const lifespan = 4000 + Math.random() * 1000; // 4-5 seconds
  const hasPowerUp = Math.random() < 0.1; // 10% chance
  
  let type: 'apple' | 'orange' | 'blue' | 'gold' = 'apple';
  if (hasPowerUp) {
    const powerUps: ('orange' | 'blue' | 'gold')[] = ['orange', 'blue', 'gold'];
    type = powerUps[Math.floor(Math.random() * powerUps.length)];
  }

  return {
    position: generateRandomPosition(occupiedPositions),
    type,
    spawnTime: now,
    lifespan,
  };
};

const generateObstacles = (occupiedPositions: Position[]): Position[] => {
  const obstacles: Position[] = [];
  for (let i = 0; i < 10; i++) {
    const newObstacle = generateRandomPosition([...occupiedPositions, ...obstacles]);
    obstacles.push(newObstacle);
  }
  return obstacles;
};

const getInitialGameState = (snakeColor: SnakeColor = 'green'): GameState => {
  const now = Date.now();
  return {
    snake: INITIAL_SNAKE,
    fruits: [generateRandomFruit(INITIAL_SNAKE)],
    obstacles: [],
    direction: INITIAL_DIRECTION,
    nextDirection: INITIAL_DIRECTION,
    score: 0,
    isGameOver: false,
    isPlaying: false,
    applesCollected: 0,
    maxLength: 1,
    snakeColor,
    activePowerUp: null,
    gameStartTime: now,
    lastFruitSpawn: now,
    lastObstacleSpawn: now,
    baseSpeed: 200,
  };
};

export const useGameState = () => {
  const [gameState, setGameState] = useState<GameState>(getInitialGameState);
  const gameRef = useRef<GameState>(gameState);

  // Keep ref in sync with state
  gameRef.current = gameState;

  const applyPowerUp = useCallback((type: PowerUpType, currentState: GameState): GameState => {
    const now = Date.now();
    let newState = { ...currentState };

    if (type === 'gold') {
      // 50% chance to gain or lose 5 points and length
      const isPositive = Math.random() < 0.5;
      const change = isPositive ? 5 : -5;
      
      newState.score = Math.max(0, newState.score + (change * 10)); // 10 points per apple normally
      
      if (isPositive) {
        // Add 5 segments to snake
        const tail = newState.snake[newState.snake.length - 1];
        for (let i = 0; i < 5; i++) {
          newState.snake.push({ ...tail });
        }
      } else {
        // Remove 5 segments from snake (but keep at least 1)
        const newLength = Math.max(1, newState.snake.length - 5);
        newState.snake = newState.snake.slice(0, newLength);
      }
      
      newState.maxLength = Math.max(newState.maxLength, newState.snake.length);
      return newState;
    } else {
      // Speed powerups (orange = faster, blue = slower)
      return {
        ...newState,
        activePowerUp: {
          type,
          startTime: now,
          duration: 3000, // 3 seconds
        },
      };
    }
  }, []);

  const updateGameTimers = useCallback((state: GameState): GameState => {
    const now = Date.now();
    let newState = { ...state };

    // Remove expired fruits
    newState.fruits = newState.fruits.filter(fruit => 
      now - fruit.spawnTime < fruit.lifespan
    );

    // Spawn new fruits (every 3-8 seconds)
    const timeSinceLastFruit = now - newState.lastFruitSpawn;
    const nextFruitSpawn = 3000 + Math.random() * 5000; // 3-8 seconds
    
    if (timeSinceLastFruit >= nextFruitSpawn) {
      const occupiedPositions = [
        ...newState.snake,
        ...newState.fruits.map(f => f.position),
        ...(newState.obstacles.length > 0 ? newState.obstacles[0].positions : []),
      ];
      newState.fruits.push(generateRandomFruit(occupiedPositions));
      newState.lastFruitSpawn = now;
    }

    // Remove expired obstacles
    newState.obstacles = newState.obstacles.filter(obstacle => 
      now - obstacle.spawnTime < obstacle.duration
    );

    // Spawn new obstacles (every 10 seconds)
    const timeSinceLastObstacle = now - newState.lastObstacleSpawn;
    if (timeSinceLastObstacle >= 10000) { // 10 seconds
      const occupiedPositions = [
        ...newState.snake,
        ...newState.fruits.map(f => f.position),
      ];
      const obstaclePositions = generateObstacles(occupiedPositions);
      newState.obstacles.push({
        positions: obstaclePositions,
        spawnTime: now,
        duration: 5000, // 5 seconds
      });
      newState.lastObstacleSpawn = now;
    }

    // Remove expired power-ups
    if (newState.activePowerUp && now - newState.activePowerUp.startTime >= newState.activePowerUp.duration) {
      newState.activePowerUp = null;
    }

    return newState;
  }, []);

  const moveSnake = useCallback(() => {
    setGameState((prev) => {
      let current = updateGameTimers(prev);
      const { snake, direction, nextDirection, fruits, obstacles } = current;
      
      // Update direction if it's valid
      let newDirection = direction;
      if (nextDirection !== direction && 
          !((direction === 'UP' && nextDirection === 'DOWN') ||
            (direction === 'DOWN' && nextDirection === 'UP') ||
            (direction === 'LEFT' && nextDirection === 'RIGHT') ||
            (direction === 'RIGHT' && nextDirection === 'LEFT'))) {
        newDirection = nextDirection;
      }

      // Calculate new head position
      const head = snake[0];
      let newHead: Position;

      switch (newDirection) {
        case 'UP':
          newHead = { x: head.x, y: head.y - 1 };
          break;
        case 'DOWN':
          newHead = { x: head.x, y: head.y + 1 };
          break;
        case 'LEFT':
          newHead = { x: head.x - 1, y: head.y };
          break;
        case 'RIGHT':
          newHead = { x: head.x + 1, y: head.y };
          break;
      }

      // Check wall collision
      if (newHead.x < 0 || newHead.x >= GRID_SIZE || newHead.y < 0 || newHead.y >= GRID_SIZE) {
        return { ...current, isGameOver: true, isPlaying: false };
      }

      // Check self collision
      if (snake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        return { ...current, isGameOver: true, isPlaying: false };
      }

      // Check obstacle collision
      const currentObstacles = obstacles.flatMap(obs => obs.positions);
      if (currentObstacles.some(obs => obs.x === newHead.x && obs.y === newHead.y)) {
        return { ...current, isGameOver: true, isPlaying: false };
      }

      // Create new snake
      const newSnake = [newHead, ...snake];
      let newFruits = [...fruits];
      let newScore = current.score;
      let newApplesCollected = current.applesCollected;

      // Check if any fruit is eaten
      const eatenFruitIndex = fruits.findIndex(fruit => 
        newHead.x === fruit.position.x && newHead.y === fruit.position.y
      );

      if (eatenFruitIndex >= 0) {
        const eatenFruit = fruits[eatenFruitIndex];
        newFruits.splice(eatenFruitIndex, 1);

        if (eatenFruit.type === 'apple') {
          newScore += 10;
          newApplesCollected += 1;
        } else {
          // Apply power-up
          const stateWithPowerUp = applyPowerUp(eatenFruit.type as PowerUpType, {
            ...current,
            snake: newSnake,
            fruits: newFruits,
            direction: newDirection,
            nextDirection: newDirection,
            score: newScore,
            applesCollected: newApplesCollected,
          });
          
          // Check win condition (1000 apples max)
          if (stateWithPowerUp.applesCollected >= 1000) {
            return {
              ...stateWithPowerUp,
              maxLength: Math.max(current.maxLength, stateWithPowerUp.snake.length),
              isGameOver: true,
              isPlaying: false,
            };
          }
          
          return {
            ...stateWithPowerUp,
            maxLength: Math.max(current.maxLength, stateWithPowerUp.snake.length),
          };
        }
        
        // Check win condition (1000 apples max)
        if (newApplesCollected >= 1000) {
          return {
            ...current,
            snake: newSnake,
            fruits: newFruits,
            direction: newDirection,
            nextDirection: newDirection,
            score: newScore,
            applesCollected: newApplesCollected,
            maxLength: Math.max(current.maxLength, newSnake.length),
            isGameOver: true,
            isPlaying: false,
          };
        }
      } else {
        // Remove tail if no fruit eaten
        newSnake.pop();
      }

      return {
        ...current,
        snake: newSnake,
        fruits: newFruits,
        direction: newDirection,
        nextDirection: newDirection,
        score: newScore,
        applesCollected: newApplesCollected,
        maxLength: Math.max(current.maxLength, newSnake.length),
      };
    });
  }, [updateGameTimers, applyPowerUp]);

  const changeDirection = useCallback((newDirection: Direction) => {
    setGameState((prev) => ({ ...prev, nextDirection: newDirection }));
  }, []);

  const startGame = useCallback((color?: SnakeColor) => {
    if (color && !gameState.isPlaying) {
      // Starting new game with color selection
      setGameState(getInitialGameState(color));
      setGameState((prev) => ({ ...prev, isPlaying: true }));
    } else {
      // Resume existing game
      setGameState((prev) => ({ ...prev, isPlaying: true }));
    }
  }, [gameState.isPlaying]);

  const pauseGame = useCallback(() => {
    setGameState((prev) => ({ ...prev, isPlaying: false }));
  }, []);

  const resetGame = useCallback(() => {
    setGameState(getInitialGameState(gameState.snakeColor));
  }, [gameState.snakeColor]);

  const getCurrentSpeed = useCallback(() => {
    let speed = Math.max(80, gameState.baseSpeed - (gameState.snake.length * 8));
    
    if (gameState.activePowerUp) {
      if (gameState.activePowerUp.type === 'orange') {
        speed = speed / 2; // 2x faster (half the delay)
      } else if (gameState.activePowerUp.type === 'blue') {
        speed = speed * 2; // 2x slower (double the delay)
      }
    }
    
    return speed;
  }, [gameState.baseSpeed, gameState.snake.length, gameState.activePowerUp]);

  return {
    gameState,
    moveSnake,
    changeDirection,
    startGame,
    pauseGame,
    resetGame,
    getCurrentSpeed,
    GRID_SIZE,
  };
};