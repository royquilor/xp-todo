// Streak progress component with weekly bonus tracking
// Following Functional Minimal Tech design principles

'use client';

import { useAppStore } from '@/store/useAppStore';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Flame, Target, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';

export function StreakProgress() {
  const { streakData, dailyStats } = useAppStore();

  const currentStreak = streakData.currentStreak;
  const longestStreak = streakData.longestStreak;
  const weeklyBonusEarned = dailyStats.weeklyBonusEarned;
  
  // Calculate progress to next weekly bonus (5 days)
  const weeklyProgress = Math.min(currentStreak, 5);
  const weeklyProgressPercent = (weeklyProgress / 5) * 100;
  const daysToWeeklyBonus = Math.max(0, 5 - currentStreak);

  // Calculate if user can earn weekly bonus
  const canEarnWeekly = currentStreak >= 5 && !weeklyBonusEarned;

  return (
    <Card className="p-4">
      <div className="space-y-4">
        {/* Current Streak */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Flame className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-foreground">Current Streak</span>
          </div>
          <Badge 
            variant="default" 
            className={cn(
              'text-sm font-mono',
              currentStreak > 0 && 'bg-primary text-primary-foreground'
            )}
          >
            {currentStreak} day{currentStreak !== 1 ? 's' : ''}
          </Badge>
        </div>

        {/* Weekly Bonus Progress */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Target className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm font-medium text-foreground">Weekly Bonus</span>
            </div>
            <div className="flex items-center space-x-2">
              {canEarnWeekly ? (
                <Badge variant="default" className="text-xs bg-green-100 text-green-800">
                  <Zap className="h-3 w-3 mr-1" />
                  Available!
                </Badge>
              ) : (
                <span className="text-xs text-muted-foreground">
                  {daysToWeeklyBonus} day{daysToWeeklyBonus !== 1 ? 's' : ''} to go
                </span>
              )}
            </div>
          </div>
          
          <Progress 
            value={weeklyProgressPercent} 
            className="h-2"
          />
          
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>Progress: {weeklyProgress}/5 days</span>
            <span>+50 XP bonus</span>
          </div>
        </div>

        {/* Longest Streak */}
        <div className="flex items-center justify-between pt-2 border-t border-border/50">
          <div className="flex items-center space-x-2">
            <Flame className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium text-foreground">Best Streak</span>
          </div>
          <Badge variant="secondary" className="text-sm font-mono">
            {longestStreak} day{longestStreak !== 1 ? 's' : ''}
          </Badge>
        </div>

        {/* Weekly Bonus Status */}
        {weeklyBonusEarned && (
          <div className="flex items-center space-x-2 p-2 bg-green-50 dark:bg-green-950/20 rounded-md">
            <Zap className="h-4 w-4 text-green-600" />
            <span className="text-sm text-green-700 dark:text-green-300">
              Weekly bonus earned this week!
            </span>
          </div>
        )}
      </div>
    </Card>
  );
}
