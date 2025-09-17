// Streak celebration component for milestones
// Following Functional Minimal Tech design principles

'use client';

import { useState, useEffect } from 'react';
import { Badge } from '@/components/ui/badge';
import { Trophy, Flame, Zap, Star, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StreakCelebrationProps {
  streak: number;
  isVisible: boolean;
  onComplete: () => void;
  type: 'daily' | 'weekly' | 'milestone';
}

export function StreakCelebration({ streak, isVisible, onComplete, type }: StreakCelebrationProps) {
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (isVisible) {
      setIsAnimating(true);
      const timer = setTimeout(() => {
        setIsAnimating(false);
        onComplete();
      }, 3000); // Show for 3 seconds

      return () => clearTimeout(timer);
    } else {
      setIsAnimating(false);
    }
  }, [isVisible, onComplete]);

  if (!isVisible) return null;

  const getCelebrationContent = () => {
    switch (type) {
      case 'daily':
        return {
          icon: <Flame className="h-6 w-6 text-orange-500" />,
          title: 'Streak Continued!',
          message: `Day ${streak} of your streak`,
          color: 'bg-orange-50 border-orange-200 text-orange-800',
        };
      case 'weekly':
        return {
          icon: <Zap className="h-6 w-6 text-yellow-500" />,
          title: 'Weekly Bonus!',
          message: '5-day streak achieved - +50 XP bonus!',
          color: 'bg-yellow-50 border-yellow-200 text-yellow-800',
        };
      case 'milestone':
        return {
          icon: <Trophy className="h-6 w-6 text-purple-500" />,
          title: 'Milestone Reached!',
          message: `${streak} day streak - Amazing dedication!`,
          color: 'bg-purple-50 border-purple-200 text-purple-800',
        };
      default:
        return {
          icon: <Star className="h-6 w-6 text-blue-500" />,
          title: 'Great Job!',
          message: 'Keep up the great work!',
          color: 'bg-blue-50 border-blue-200 text-blue-800',
        };
    }
  };

  const content = getCelebrationContent();

  return (
    <div
      className={cn(
        'fixed top-20 left-1/2 transform -translate-x-1/2 z-50 animate-slide-up cursor-pointer',
        isAnimating && 'streak-celebration'
      )}
      onClick={() => {
        setIsAnimating(false);
        onComplete();
      }}
    >
      <div className={cn(
        'border rounded-lg p-4 shadow-lg max-w-sm hover:shadow-xl transition-shadow',
        content.color
      )}>
        <div className="flex items-center space-x-3">
          <div className="flex-shrink-0">
            {content.icon}
          </div>
          <div className="flex-1">
            <div className="text-sm font-medium">
              {content.title}
            </div>
            <div className="text-xs opacity-90">
              {content.message}
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Badge variant="default" className="text-xs font-mono">
              {streak}
            </Badge>
            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsAnimating(false);
                onComplete();
              }}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
        
        {/* Celebration Animation */}
        <div className="mt-2 flex items-center space-x-1">
          <Star className="h-3 w-3 animate-pulse" />
          <span className="text-xs font-medium">
            Streak milestone!
          </span>
        </div>
      </div>
    </div>
  );
}
