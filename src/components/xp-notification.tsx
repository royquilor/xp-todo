// XP notification component with animations
// Following Functional Minimal Tech design principles

'use client';

import { useState, useEffect } from 'react';
import { Badge } from '@/components/ui/badge';
import { Trophy, Zap, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface XPNotificationProps {
  xp: number;
  isVisible: boolean;
  onComplete: () => void;
}

export function XPNotification({ xp, isVisible, onComplete }: XPNotificationProps) {
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    if (isVisible) {
      setIsAnimating(true);
      const timer = setTimeout(() => {
        setIsAnimating(false);
        onComplete();
      }, 2000); // Show for 2 seconds

      return () => clearTimeout(timer);
    } else {
      setIsAnimating(false);
    }
  }, [isVisible, onComplete]);

  if (!isVisible) return null;

  return (
    <div
      className={cn(
        'fixed top-20 right-4 z-50 animate-slide-up cursor-pointer',
        isAnimating && 'xp-gain'
      )}
      onClick={() => {
        setIsAnimating(false);
        onComplete();
      }}
    >
      <div className="bg-card border border-primary/20 rounded-lg p-4 shadow-lg hover:shadow-xl transition-shadow">
        <div className="flex items-center space-x-3">
          <div className="flex-shrink-0">
            <Trophy className="h-5 w-5 text-primary" />
          </div>
          <div className="flex-1">
            <div className="text-sm font-medium text-foreground">
              Task Completed!
            </div>
            <div className="text-xs text-muted-foreground">
              Great work on staying focused
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Badge variant="default" className="text-sm font-mono">
              +{xp} XP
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
        
        {/* XP Gain Animation */}
        <div className="mt-2 flex items-center space-x-1">
          <Zap className="h-3 w-3 text-primary" />
          <span className="text-xs text-primary font-medium">
            XP gained!
          </span>
        </div>
      </div>
    </div>
  );
}
