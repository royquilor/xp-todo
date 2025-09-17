// Streak progress dialog component with weekly bonus tracking
// Following Functional Minimal Tech design principles

'use client';

import { useState } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Flame, Target, Zap, Trophy } from 'lucide-react';

export function StreakProgressDialog() {
  const { streakData, dailyStats } = useAppStore();
  const [open, setOpen] = useState(false);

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
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
          <Flame className="h-4 w-4" />
          <span className="sr-only">View streak progress</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <Flame className="h-5 w-5 text-orange-500" />
            <span>Streak Progress</span>
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-6">
          {/* Current Streak */}
          <div className="text-center">
            <div className="text-4xl font-bold text-orange-600 mb-2">
              {currentStreak}
            </div>
            <div className="text-sm text-muted-foreground">
              Day{currentStreak !== 1 ? 's' : ''} streak
            </div>
            {currentStreak > 0 && (
              <div className="mt-2">
                <Badge variant="default" className="bg-orange-100 text-orange-800 dark:bg-orange-900/20 dark:text-orange-300">
                  <Flame className="h-3 w-3 mr-1" />
                  On fire!
                </Badge>
              </div>
            )}
          </div>

          {/* Weekly Bonus Progress */}
          <div className="space-y-3">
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
              className="h-3"
            />
            
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>Progress: {weeklyProgress}/5 days</span>
              <span className="font-medium">+50 XP bonus</span>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-3 bg-muted/30 rounded-lg">
              <div className="text-2xl font-bold text-foreground">{longestStreak}</div>
              <div className="text-xs text-muted-foreground">Best Streak</div>
            </div>
            <div className="text-center p-3 bg-muted/30 rounded-lg">
              <div className="text-2xl font-bold text-foreground">
                {Object.keys(streakData.dailyActivity).filter(date => streakData.dailyActivity[date]).length}
              </div>
              <div className="text-xs text-muted-foreground">Active Days</div>
            </div>
          </div>

          {/* Weekly Bonus Status */}
          {weeklyBonusEarned && (
            <div className="flex items-center space-x-2 p-3 bg-green-50 dark:bg-green-950/20 rounded-lg">
              <Trophy className="h-5 w-5 text-green-600" />
              <div>
                <div className="text-sm font-medium text-green-700 dark:text-green-300">
                  Weekly bonus earned!
                </div>
                <div className="text-xs text-green-600 dark:text-green-400">
                  Great job maintaining your streak
                </div>
              </div>
            </div>
          )}

          {/* Motivation Message */}
          {currentStreak === 0 && (
            <div className="text-center p-4 bg-muted/30 rounded-lg">
              <div className="text-sm text-muted-foreground">
                Complete a task to start your streak! 🔥
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
