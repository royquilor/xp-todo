// Timer display component with circular progress indicator
// Following Functional Minimal Tech design principles

'use client';

import { useAppStore } from '@/store/useAppStore';
import { Button } from '@/components/ui/button';
import { Play, Pause, Square, RotateCcw } from 'lucide-react';
import { cn } from '@/lib/utils';

interface TimerDisplayProps {
  className?: string;
}

export function TimerDisplay({ className }: TimerDisplayProps) {
  const { timer, startTimer, pauseTimer, stopTimer, resetTimer, tasks } = useAppStore();

  const currentTask = timer.currentTaskId 
    ? tasks.find(task => task.id === timer.currentTaskId)
    : null;

  const progress = timer.totalTime > 0 
    ? ((timer.totalTime - timer.timeRemaining) / timer.totalTime) * 100 
    : 0;

  const minutes = Math.floor(timer.timeRemaining / 60);
  const seconds = timer.timeRemaining % 60;
  const timeString = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

  const handleStart = () => {
    if (currentTask) {
      startTimer(currentTask.id);
    }
  };

  return (
    <div className={cn('bg-card border border-border/50 rounded-lg p-6', className)}>
      {/* Timer Circle */}
      <div className="flex flex-col items-center space-y-4">
        <div className="relative w-32 h-32">
          {/* Background Circle */}
          <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke="currentColor"
              strokeWidth="8"
              className="text-muted/20"
            />
            {/* Progress Circle */}
            <circle
              cx="50"
              cy="50"
              r="45"
              fill="none"
              stroke="currentColor"
              strokeWidth="8"
              strokeLinecap="round"
              className={cn(
                'text-primary transition-all duration-1000 ease-linear',
                timer.isRunning && 'timer-pulse'
              )}
              strokeDasharray={`${2 * Math.PI * 45}`}
              strokeDashoffset={`${2 * Math.PI * 45 * (1 - progress / 100)}`}
            />
          </svg>
          
          {/* Timer Text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className="text-2xl font-mono font-semibold text-foreground">
              {timeString}
            </div>
            <div className="text-xs text-muted-foreground">
              {Math.round(progress)}%
            </div>
          </div>
        </div>

        {/* Current Task */}
        {currentTask && (
          <div className="text-center">
            <div className="text-sm text-muted-foreground">Current Task</div>
            <div className="text-base font-medium text-foreground">
              {currentTask.title}
            </div>
          </div>
        )}

        {/* Timer Controls */}
        <div className="flex items-center space-x-2">
          {!timer.isRunning ? (
            <Button
              onClick={handleStart}
              disabled={!currentTask}
              className="flex items-center space-x-2"
            >
              <Play className="h-4 w-4" />
              <span>Start</span>
            </Button>
          ) : (
            <Button
              onClick={pauseTimer}
              variant="outline"
              className="flex items-center space-x-2"
            >
              <Pause className="h-4 w-4" />
              <span>Pause</span>
            </Button>
          )}

          <Button
            onClick={stopTimer}
            variant="outline"
            size="sm"
            className="flex items-center space-x-1"
          >
            <Square className="h-3 w-3" />
            <span>Stop</span>
          </Button>

          <Button
            onClick={resetTimer}
            variant="ghost"
            size="sm"
            className="flex items-center space-x-1"
          >
            <RotateCcw className="h-3 w-3" />
            <span>Reset</span>
          </Button>
        </div>

        {/* Timer Status */}
        <div className="text-xs text-muted-foreground text-center">
          {timer.isRunning ? (
            <span className="text-primary">Timer Running</span>
          ) : timer.timeRemaining === 0 ? (
            <span className="text-destructive">Timer Complete</span>
          ) : (
            <span>Timer Ready</span>
          )}
        </div>
      </div>
    </div>
  );
}
