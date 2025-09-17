// Streak calendar dialog component
// Following Functional Minimal Tech design principles

'use client';

import { useState } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Calendar, Flame } from 'lucide-react';
import { cn } from '@/lib/utils';

export function StreakCalendarDialog() {
  const { streakData } = useAppStore();
  const [open, setOpen] = useState(false);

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
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
          <Calendar className="h-4 w-4" />
          <span className="sr-only">View streak calendar</span>
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <Flame className="h-5 w-5 text-orange-500" />
            <span>Streak Calendar</span>
          </DialogTitle>
        </DialogHeader>
        
        <div className="space-y-4">
          {/* Streak Stats */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">{currentStreak}</div>
                <div className="text-xs text-muted-foreground">Current</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-muted-foreground">{longestStreak}</div>
                <div className="text-xs text-muted-foreground">Best</div>
              </div>
            </div>
            <Badge variant="secondary" className="text-sm">
              {calendarDays.filter(day => day.hasActivity).length} active days
            </Badge>
          </div>

          {/* Calendar Grid */}
          <div className="space-y-2">
            <div className="text-sm font-medium text-foreground">Last 30 days</div>
            <div className="grid grid-cols-7 gap-1">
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
                    'w-8 h-8 rounded-sm flex items-center justify-center text-xs calendar-day',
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
          </div>

          {/* Legend */}
          <div className="flex items-center justify-center space-x-4 text-xs text-muted-foreground">
            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 bg-primary rounded-sm"></div>
              <span>Active day</span>
            </div>
            <div className="flex items-center space-x-1">
              <div className="w-3 h-3 bg-muted/30 rounded-sm"></div>
              <span>No activity</span>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
