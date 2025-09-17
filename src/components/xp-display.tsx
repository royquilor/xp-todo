// XP display component showing daily and section XP
// Following Functional Minimal Tech design principles

'use client';

import { useAppStore } from '@/store/useAppStore';
import { SECTION_CONFIG } from '@/types';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Trophy, Target, Zap } from 'lucide-react';
import { cn } from '@/lib/utils';

interface XPDisplayProps {
  className?: string;
}

export function XPDisplay({ className }: XPDisplayProps) {
  const { dailyStats, currentSection } = useAppStore();

  const currentSectionConfig = SECTION_CONFIG[currentSection];
  const currentSectionXP = dailyStats.sectionXP[currentSection];

  return (
    <div className={cn('space-y-4', className)}>
      {/* Daily Total XP */}
      <Card className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Trophy className="h-4 w-4 text-primary" />
            <span className="text-sm font-medium text-foreground">Daily Total</span>
          </div>
          <Badge variant="default" className="text-sm font-mono">
            {dailyStats.totalXP} XP
          </Badge>
        </div>
        <div className="mt-2 text-xs text-muted-foreground">
          {dailyStats.tasksCompleted} tasks completed
        </div>
      </Card>

      {/* Current Section XP */}
      <Card className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Target className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium text-foreground">
              {currentSectionConfig.label}
            </span>
          </div>
          <Badge 
            variant="secondary" 
            className={cn(
              'text-sm font-mono',
              currentSectionXP > 0 && 'bg-primary/10 text-primary'
            )}
          >
            {currentSectionXP} XP
          </Badge>
        </div>
        <div className="mt-2 text-xs text-muted-foreground">
          {currentSectionConfig.description}
        </div>
      </Card>

      {/* All Sections XP */}
      <Card className="p-4">
        <div className="space-y-2">
          <div className="flex items-center space-x-2 mb-3">
            <Zap className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm font-medium text-foreground">All Sections</span>
          </div>
          
          <div className="grid grid-cols-3 gap-2">
            {Object.entries(SECTION_CONFIG).map(([key, config]) => {
              const section = key as keyof typeof dailyStats.sectionXP;
              const sectionXP = dailyStats.sectionXP[section];
              const isCurrentSection = section === currentSection;

              return (
                <div
                  key={section}
                  className={cn(
                    'text-center p-2 rounded-md transition-colors',
                    isCurrentSection && 'bg-primary/5 border border-primary/20'
                  )}
                >
                  <div className="text-xs text-muted-foreground mb-1">
                    {config.label}
                  </div>
                  <div className={cn(
                    'text-sm font-mono font-medium',
                    sectionXP > 0 ? 'text-primary' : 'text-muted-foreground'
                  )}>
                    {sectionXP}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Card>
    </div>
  );
}
