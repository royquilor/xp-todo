// Section navigation component for Creator, Client, Life tabs
// Following Functional Minimal Tech design principles

'use client';

import { Section, SECTION_CONFIG } from '@/types';
import { useAppStore } from '@/store/useAppStore';
import { cn } from '@/lib/utils';

interface SectionNavigationProps {
  className?: string;
}

export function SectionNavigation({ className }: SectionNavigationProps) {
  const { currentSection, setCurrentSection, dailyStats } = useAppStore();

  return (
    <nav className={cn('flex space-x-1 bg-muted/30 p-1 rounded-lg', className)}>
      {Object.entries(SECTION_CONFIG).map(([key, config]) => {
        const section = key as Section;
        const isActive = currentSection === section;
        const sectionXP = dailyStats.sectionXP[section];

        return (
          <button
            key={section}
            onClick={() => setCurrentSection(section)}
            className={cn(
              'flex-1 flex items-center justify-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-150',
              'hover:bg-background/50 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2',
              isActive
                ? 'bg-background text-foreground shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            )}
          >
            <span>{config.label}</span>
            {sectionXP > 0 && (
              <span className="text-xs bg-primary/10 text-primary px-1.5 py-0.5 rounded-full">
                {sectionXP}
              </span>
            )}
          </button>
        );
      })}
    </nav>
  );
}
