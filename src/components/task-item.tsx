// Task item component with circular progress button
// Following Functional Minimal Tech design principles

'use client';

import { Task } from '@/types';
import { useAppStore } from '@/store/useAppStore';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2, Circle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useState } from 'react';

interface TaskItemProps {
  task: Task;
  onUpdate: (title: string) => void;
  isCompleted?: boolean;
}

export function TaskItem({ task, onUpdate, isCompleted = false }: TaskItemProps) {
  const { startTaskTimer, pauseTaskTimer, tasks } = useAppStore();
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);

  // Get the current task state (including timer state)
  const currentTask = tasks.find(t => t.id === task.id) || task;
  const timerState = currentTask.timerState || {
    isRunning: false,
    timeRemaining: 1800, // 30 minutes default
    totalTime: 1800,
  };
  
  const isRunning = timerState.isRunning;
  const isDisabled = tasks.some(t => t.timerState?.isRunning && t.id !== task.id);
  
  // Calculate progress percentage
  const progress = timerState.totalTime > 0 
    ? ((timerState.totalTime - timerState.timeRemaining) / timerState.totalTime) * 100 
    : 0;

  // Format timer text
  const minutes = Math.floor(timerState.timeRemaining / 60);
  const seconds = timerState.timeRemaining % 60;
  const timeString = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

  const handleSaveEdit = () => {
    if (editTitle.trim()) {
      onUpdate(editTitle.trim());
      setIsEditing(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSaveEdit();
    } else if (e.key === 'Escape') {
      setIsEditing(false);
      setEditTitle(task.title);
    }
  };

  const handleProgressClick = () => {
    if (isCompleted) return;
    
    // If another task is running, don't allow starting this one
    if (isDisabled) {
      return;
    }
    
    if (isRunning) {
      pauseTaskTimer(task.id);
    } else {
      startTaskTimer(task.id);
    }
  };

  return (
    <div
      className={cn(
        'flex items-center space-x-3 py-2 px-1 transition-all duration-150',
        'hover:bg-muted/30 focus-within:bg-muted/30',
        isCompleted && 'opacity-60',
        isRunning && 'bg-primary/5'
      )}
    >
      {/* Circular Progress Button */}
      <button
        onClick={handleProgressClick}
        disabled={isCompleted || isDisabled}
        className={cn(
          'flex-shrink-0 w-5 h-5 rounded-full transition-all duration-150',
          'hover:scale-105 focus:outline-none focus:ring-1 focus:ring-ring focus:ring-offset-1',
          'disabled:cursor-not-allowed disabled:hover:scale-100',
          isDisabled && 'opacity-50'
        )}
      >
        <div className="relative w-5 h-5">
          {/* Background Circle */}
          <svg className="w-5 h-5 transform -rotate-90" viewBox="0 0 20 20">
            <circle
              cx="10"
              cy="10"
              r="8"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              className={cn(
                isCompleted ? 'text-primary' : 'text-muted/40'
              )}
            />
            {/* Progress Circle */}
            {!isCompleted && (
              <circle
                cx="10"
                cy="10"
                r="8"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                className={cn(
                  'transition-all duration-1000 ease-linear',
                  isRunning ? 'text-primary timer-pulse' : 'text-primary/60'
                )}
                strokeDasharray={`${2 * Math.PI * 8}`}
                strokeDashoffset={`${2 * Math.PI * 8 * (1 - progress / 100)}`}
              />
            )}
          </svg>
          
          {/* Center Icon */}
          <div className="absolute inset-0 flex items-center justify-center">
            {isCompleted ? (
              <CheckCircle2 className="h-3 w-3 text-primary" />
            ) : (
              <Circle className={cn(
                'h-2 w-2',
                isRunning ? 'text-primary' : 'text-muted-foreground'
              )} />
            )}
          </div>
        </div>
      </button>

      {/* Task Content */}
      <div className="flex-1 min-w-0">
        {isEditing ? (
          <input
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            onKeyDown={handleKeyPress}
            onBlur={handleSaveEdit}
            className="w-full text-sm bg-transparent border-none outline-none focus:ring-0"
            autoFocus
          />
        ) : (
          <button
            onClick={() => !isCompleted && setIsEditing(true)}
            className={cn(
              'text-sm text-left w-full hover:text-primary transition-colors',
              isCompleted && 'line-through text-muted-foreground',
              !isCompleted && 'cursor-pointer'
            )}
          >
            {task.title}
          </button>
        )}
        
        {/* Status and XP in one line */}
        <div className="flex items-center space-x-2 mt-1">
          {/* Status Indicator */}
          {isRunning && (
            <span className="text-xs text-primary font-mono font-medium">
              {timeString}
            </span>
          )}
          
          {/* XP Badge */}
          <Badge 
            variant={isCompleted ? "default" : "secondary"} 
            className="text-xs h-5 px-1.5"
          >
            {task.xp} XP
          </Badge>
        </div>
      </div>

    </div>
  );
}
