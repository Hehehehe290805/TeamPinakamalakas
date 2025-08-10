export interface Position {
  x: number;
  y: number;
}

export type SnakeColor = 'green' | 'red' | 'yellow' | 'blue' | 'purple' | 'pink';

export type PowerUpType = 'orange' | 'blue' | 'gold';

export interface Fruit {
  position: Position;
  type: 'apple' | 'orange' | 'blue' | 'gold';
  spawnTime: number;
  lifespan: number;
}

export interface Obstacle {
  positions: Position[];
  spawnTime: number;
  duration: number;
}

export interface ActivePowerUp {
  type: PowerUpType;
  startTime: number;
  duration: number;
}

export interface GameState {
  snake: Position[];
  fruits: Fruit[];
  obstacles: Obstacle[];
  direction: Direction;
  nextDirection: Direction;
  score: number;
  isGameOver: boolean;
  isPlaying: boolean;
  applesCollected: number;
  maxLength: number;
  snakeColor: SnakeColor;
  activePowerUp: ActivePowerUp | null;
  gameStartTime: number;
  lastFruitSpawn: number;
  lastObstacleSpawn: number;
  baseSpeed: number;
}

export type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';

export interface GameStats {
  fps: number;
  isMobile: boolean;
  snakePosition: Position;
  score: number;
}