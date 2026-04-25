import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, RotateCcw, Play, Pause } from 'lucide-react';

interface Point {
  x: number;
  y: number;
}

const GRID_SIZE = 22;
const INITIAL_SPEED = 250;
const SPEED_INCREMENT = 3;
const MIN_SPEED = 50;

export default function SnakeGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [snake, setSnake] = useState<Point[]>([{ x: 10, y: 10 }]);
  const [food, setFood] = useState<Point>({ x: 15, y: 15 });
  const [direction, setDirection] = useState<Point>({ x: 1, y: 0 });
  const [nextDirection, setNextDirection] = useState<Point>({ x: 1, y: 0 });
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [isGameOver, setIsGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(true);
  const [speed, setSpeed] = useState(INITIAL_SPEED);

  const generateFood = useCallback((currentSnake: Point[]) => {
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const isOnSnake = currentSnake.some(
        (segment) => segment.x === newFood!.x && segment.y === newFood!.y
      );
      if (!isOnSnake) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake([{ x: 11, y: 11 }]);
    setFood({ x: 15, y: 15 });
    setDirection({ x: 1, y: 0 });
    setNextDirection({ x: 1, y: 0 });
    setScore(0);
    setIsGameOver(false);
    setIsPaused(false);
    setSpeed(INITIAL_SPEED);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (direction.y === 0) setNextDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (direction.y === 0) setNextDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (direction.x === 0) setNextDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (direction.x === 0) setNextDirection({ x: 1, y: 0 });
          break;
        case ' ':
          if (!isGameOver) setIsPaused((p) => !p);
          else resetGame();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [direction, isGameOver]);

  useEffect(() => {
    if (isPaused || isGameOver) return;

    const moveSnake = () => {
      setSnake((prevSnake) => {
        const head = prevSnake[0];
        const newHead = {
          x: (head.x + nextDirection.x + GRID_SIZE) % GRID_SIZE,
          y: (head.y + nextDirection.y + GRID_SIZE) % GRID_SIZE,
        };

        // Collision check
        if (prevSnake.some((segment) => segment.x === newHead.x && segment.y === newHead.y)) {
          setIsGameOver(true);
          setHighScore((h) => Math.max(h, score));
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        // Food check
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore((s) => s + 100);
          setFood(generateFood(newSnake));
          setSpeed((s) => Math.max(MIN_SPEED, s - SPEED_INCREMENT));
        } else {
          newSnake.pop();
        }

        setDirection(nextDirection);
        return newSnake;
      });
    };

    const intervalId = setInterval(moveSnake, speed);
    return () => clearInterval(intervalId);
  }, [nextDirection, food, isPaused, isGameOver, speed, score, generateFood]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const cellSize = canvas.width / GRID_SIZE;

    // Clear background
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw grid lines
    ctx.strokeStyle = 'rgba(0, 255, 0, 0.05)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= GRID_SIZE; i++) {
      ctx.beginPath();
      ctx.moveTo(i * cellSize, 0);
      ctx.lineTo(i * cellSize, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * cellSize);
      ctx.lineTo(canvas.width, i * cellSize);
      ctx.stroke();
    }

    // Draw snake
    snake.forEach((segment, index) => {
      const isHead = index === 0;
      ctx.fillStyle = '#00ff00';
      
      if (isHead) {
        ctx.shadowBlur = 10;
        ctx.shadowColor = '#00ff00';
      } else {
        ctx.shadowBlur = 0;
      }

      ctx.beginPath();
      ctx.roundRect(
        segment.x * cellSize + 1,
        segment.y * cellSize + 1,
        cellSize - 2,
        cellSize - 2,
        2
      );
      ctx.fill();
    });

    // Draw food
    ctx.shadowBlur = 15;
    ctx.shadowColor = '#ff0055';
    ctx.fillStyle = '#ff0055';
    ctx.beginPath();
    ctx.roundRect(
      food.x * cellSize + cellSize / 4,
      food.y * cellSize + cellSize / 4,
      cellSize / 2,
      cellSize / 2,
      2
    );
    ctx.fill();
    ctx.shadowBlur = 0;

  }, [snake, food]);

  return (
    <div className="flex flex-col items-center gap-4 p-6 bg-dark-card rounded-2xl neon-border-green-bold relative overflow-hidden h-full">
      <div className="grid-background absolute inset-0 opacity-20 pointer-events-none" />
      
      <div className="w-full flex justify-between items-end mb-2 z-10">
        <div className="flex flex-col">
          <span className="text-[10px] opacity-60 uppercase tracking-widest">Score</span>
          <span className="text-3xl font-black text-glow-cyan text-neon-cyan">{score.toString().padStart(6, '0')}</span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[10px] opacity-60 uppercase tracking-widest flex items-center gap-1">
            <Trophy size={10} /> Best
          </span>
          <span className="text-xl font-bold text-neon-green">{highScore.toString().padStart(6, '0')}</span>
        </div>
      </div>

      <div className="relative z-10 w-full flex justify-center">
        <canvas
          ref={canvasRef}
          width={440}
          height={440}
          className="rounded border border-neon-green/20 bg-black max-w-full"
          id="game-canvas"
        />
        
        <AnimatePresence>
          {(isPaused || isGameOver) && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 backdrop-blur-[2px] rounded"
            >
              <div className="text-center space-y-6">
                {isGameOver ? (
                  <>
                    <h2 className="text-4xl font-black text-neon-pink text-glow-pink italic uppercase tracking-tighter">System_Crash</h2>
                    <p className="text-xs opacity-50">FINAL_SCORE: {score}</p>
                    <button
                      onClick={resetGame}
                      className="px-8 py-3 bg-neon-green text-black font-black hover:scale-105 transition-transform flex items-center gap-3 mx-auto"
                    >
                      <RotateCcw size={20} /> REBOOT
                    </button>
                  </>
                ) : (
                  <>
                    <h2 className="text-4xl font-black text-neon-green text-glow-green uppercase tracking-[0.2em]">Ready?</h2>
                    <p className="text-xs opacity-50 underline underline-offset-4 decoration-neon-green/30">PRESS SPACE TO INITIATE</p>
                    <button
                      onClick={() => setIsPaused(false)}
                      className="w-20 h-20 rounded-full border-4 border-neon-green flex items-center justify-center text-neon-green hover:bg-neon-green hover:text-black transition-all group"
                    >
                      <Play size={32} className="group-hover:fill-current fill-transparent ml-1" />
                    </button>
                  </>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="w-full flex justify-between items-center z-10 bg-black/50 px-3 py-1 border border-neon-green/10 rounded text-[9px] uppercase tracking-widest opacity-40">
        <span>Status: {isGameOver ? 'Offline' : 'Nominal'}</span>
        <span>Clock: {speed}ms</span>
        <span>Grid: {GRID_SIZE}x{GRID_SIZE}</span>
      </div>
    </div>
  );
}
