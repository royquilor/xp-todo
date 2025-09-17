// Streak calendar component showing daily progress
// Following Functional Minimal Tech design principles

'use client';

import { useAppStore } from '@/store/useAppStore';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Flame, Calendar } from 'lucide-react';
import { cn } from '@/lib/utils';

export function StreakCalendar() {
  const { streakData } = useAppStore();

  // Generate calendar days for the last 30 days
  const generateCalendarDays = () => {
    const days = [];
    const today = new Date();
    
    for (let i = 29; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      
      const dateString = date.toISOString().split('T')[0];
      const hasActivity = streakData.dailyActivity[dateString] || false;
      const isToday = i === 0;
      
      days.push({
        date,
        dateString,
        hasActivity,
        isToday,
        dayOfWeek: date.getDay(),
        dayOfMonth: date.getDate(),
      });
    }
    
    return days;
  };

  const calendarDays = generateCalendarDays();
  const currentStreak = streakData.currentStreak;
  const longestStreak = streakData.longestStreak;

  return (
    <Card className="p-4">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center space-x-2">
          <Flame className="h-4 w-4 text-primary" />
          <span className="text-sm font-medium text-foreground">Streak Calendar</span>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant="secondary" className="text-xs">
            {currentStreak} day{currentStreak !== 1 ? 's' : ''}
          </Badge>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="grid grid-cols-7 gap-1 mb-3">
        {/* Day headers */}
        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, index) => (
          <div key={index} className="text-xs text-muted-foreground text-center p-1">
            {day}
          </div>
        ))}
        
        {/* Calendar days */}
        {calendarDays.map((day) => (
          <div
            key={day.dateString}
            className={cn(
              'w-6 h-6 rounded-sm flex items-center justify-center text-xs calendar-day',
              day.hasActivity && 'bg-primary text-primary-foreground',
              !day.hasActivity && 'bg-muted/30 text-muted-foreground',
              day.isToday && 'ring-2 ring-primary/50',
              day.dayOfWeek === 0 && 'col-start-1', // Sunday
              day.dayOfWeek === 1 && 'col-start-2', // Monday
              day.dayOfWeek === 2 && 'col-start-3', // Tuesday
              day.dayOfWeek === 3 && 'col-start-4', // Wednesday
              day.dayOfWeek === 4 && 'col-start-5', // Thursday
              day.dayOfWeek === 5 && 'col-start-6', // Friday
              day.dayOfWeek === 6 && 'col-start-7', // Saturday
            )}
          >
            {day.dayOfMonth}
          </div>
        ))}
      </div>

      {/* Streak Stats */}
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <div className="flex items-center space-x-1">
          <Calendar className="h-3 w-3" />
          <span>Last 30 days</span>
        </div>
        <div className="flex items-center space-x-3">
          <span>Best: {longestStreak} days</span>
        </div>
      </div>
    </Card>
  );
}
