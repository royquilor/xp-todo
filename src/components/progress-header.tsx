// Progress header with 3 cards in horizontal grid
// Following Functional Minimal Tech design principles

'use client';

import { useState, useEffect } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { SECTION_CONFIG } from '@/types';
import { Badge } from '@/components/ui/badge';
import { Trophy, Target, Flame } from 'lucide-react';
import { cn } from '@/lib/utils';
import { XPAnimation } from './xp-animation';
import { StreakCalendarDialog } from './streak-calendar-dialog';
import { StreakProgressDialog } from './streak-progress-dialog';

export function ProgressHeader() {
  // Subscribe to specific parts of the store to ensure re-renders
  const dailyStats = useAppStore((state) => state.dailyStats);
  const currentSection = useAppStore((state) => state.currentSection);
  const streakData = useAppStore((state) => state.streakData);
  
  const [previousTotalXP, setPreviousTotalXP] = useState(0);
  const [previousSectionXP, setPreviousSectionXP] = useState(0);

  const currentSectionConfig = SECTION_CONFIG[currentSection];
  const currentSectionXP = dailyStats.sectionXP[currentSection];


  // Update previous values when XP changes (for animation)
  useEffect(() => {
    if (dailyStats.totalXP > previousTotalXP) {
      setPreviousTotalXP(dailyStats.totalXP);
    }
  }, [dailyStats.totalXP, previousTotalXP]);

  useEffect(() => {
    if (currentSectionXP > previousSectionXP) {
      setPreviousSectionXP(currentSectionXP);
    }
  }, [currentSectionXP, previousSectionXP]);

  return (
    <div className="flex items-center justify-between py-4 mb-6 border-b border-border/30">
      {/* Left: Daily Stats */}
      <div className="flex items-center space-x-6">
        <div className="flex items-center space-x-2">
          <Trophy className="h-4 w-4 text-primary" />
          <span className="text-sm font-medium text-foreground">Daily</span>
          <Badge 
            variant="default" 
            className={cn(
              'text-xs font-mono transition-all duration-300',
              dailyStats.totalXP > previousTotalXP && 'xp-pulse'
            )}
          >
            <XPAnimation 
              currentXP={dailyStats.totalXP} 
              previousXP={previousTotalXP}
            /> XP
          </Badge>
        </div>
        
        <div className="flex items-center space-x-2">
          <Target className="h-4 w-4 text-muted-foreground" />
          <span className="text-sm font-medium text-foreground">
            {currentSectionConfig.label}
          </span>
          <Badge 
            variant="secondary" 
            className={cn(
              'text-xs font-mono transition-all duration-300',
              currentSectionXP > 0 && 'bg-primary/10 text-primary',
              currentSectionXP > previousSectionXP && 'xp-pulse'
            )}
          >
            <XPAnimation 
              currentXP={currentSectionXP} 
              previousXP={previousSectionXP}
            /> XP
          </Badge>
        </div>
      </div>

      {/* Right: Streak Actions */}
      <div className="flex items-center space-x-2">
        <div className="flex items-center space-x-2">
          <Flame className="h-4 w-4 text-orange-500" />
          <span className="text-sm font-medium text-foreground">
            {streakData.currentStreak} day{streakData.currentStreak !== 1 ? 's' : ''}
          </span>
        </div>
        <div className="flex items-center space-x-1">
          <StreakCalendarDialog />
          <StreakProgressDialog />
        </div>
      </div>
    </div>
  );
}
