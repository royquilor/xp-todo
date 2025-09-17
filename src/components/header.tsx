// Header component with date/time display
// Following Functional Minimal Tech design principles

'use client';

import { useState, useEffect } from 'react';
import { getCurrentDate, getCurrentTime } from '@/lib/storage';
import { useAppStore } from '@/store/useAppStore';
import { Button } from '@/components/ui/button';

export function Header() {
  const [currentTime, setCurrentTime] = useState('');
  const [currentDate, setCurrentDate] = useState('');
  const clearAllData = useAppStore((state) => state.clearAllData);

  // Update time every second
  useEffect(() => {
    const updateTime = () => {
      setCurrentTime(getCurrentTime());
      setCurrentDate(getCurrentDate());
    };

    // Initial update
    updateTime();

    // Update every second
    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  const handleClearData = () => {
    if (confirm('Are you sure you want to clear all data? This will reset your progress, tasks, and XP.')) {
      clearAllData();
    }
  };

  return (
    <header className="border-b border-border/50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* App title */}
          <div className="flex items-center space-x-3">
            <h1 className="text-base font-semibold text-foreground">
              XP Todo Timer
            </h1>
            <div className="h-1 w-1 rounded-full bg-muted-foreground/50" />
            <span className="text-xs text-muted-foreground">
              Focus • Create • Ship
            </span>
          </div>

          {/* Date and time display with clear data button */}
          <div className="flex items-center space-x-4">
            <div className="text-right">
              <div className="text-sm font-medium text-foreground">
                {currentTime}
              </div>
              <div className="text-xs text-muted-foreground">
                {currentDate}
              </div>
            </div>
            
            {/* Reset button */}
            <Button
              variant="outline"
              size="sm"
              onClick={handleClearData}
              className="h-8 px-3 text-xs text-muted-foreground hover:text-destructive"
            >
              Reset
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
