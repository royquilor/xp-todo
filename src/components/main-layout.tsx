// Main layout component with progress header and task sections
// Following Functional Minimal Tech design principles

'use client';

import { useEffect, useState } from 'react';
import { useAppStore } from '@/store/useAppStore';
import { SectionNavigation } from './section-navigation';
import { TaskList } from './task-list';
import { ProgressHeader } from './progress-header';
import { XPNotification } from './xp-notification';
import { StreakCelebration } from './streak-celebration';

export function MainLayout() {
  const { currentSection, loadData, dailyStats, streakData } = useAppStore();
  const [showXPNotification, setShowXPNotification] = useState(false);
  const [lastXP, setLastXP] = useState(dailyStats.totalXP);
  const [xpGained, setXpGained] = useState(0);
  const [showStreakCelebration, setShowStreakCelebration] = useState(false);
  const [lastStreak, setLastStreak] = useState(streakData.currentStreak);
  const [celebrationType, setCelebrationType] = useState<'daily' | 'weekly' | 'milestone'>('daily');

  // Load data on mount
  useEffect(() => {
    loadData();
  }, [loadData]);

  // Timer tick effect for individual task timers
  useEffect(() => {
    const interval = setInterval(() => {
      useAppStore.getState().tickTaskTimers();
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // XP notification system
  useEffect(() => {
    if (dailyStats.totalXP > lastXP) {
      const gained = dailyStats.totalXP - lastXP;
      setXpGained(gained);
      setShowXPNotification(true);
      setLastXP(dailyStats.totalXP);
    }
  }, [dailyStats.totalXP, lastXP]);

  // Streak celebration system
  useEffect(() => {
    if (streakData.currentStreak > lastStreak) {
      const newStreak = streakData.currentStreak;
      
      // Determine celebration type
      if (newStreak === 5 && !dailyStats.weeklyBonusEarned) {
        setCelebrationType('weekly');
      } else if (newStreak % 10 === 0) {
        setCelebrationType('milestone');
      } else {
        setCelebrationType('daily');
      }
      
      setShowStreakCelebration(true);
      setLastStreak(newStreak);
    }
  }, [streakData.currentStreak, lastStreak, dailyStats.weeklyBonusEarned]);

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-6 max-w-4xl">
        <div className="space-y-6">
          {/* Progress Header */}
          <ProgressHeader />

          {/* Section Navigation */}
          <SectionNavigation />

          {/* Current Section Tasks */}
          <TaskList section={currentSection} />
        </div>
      </div>

      {/* XP Notification */}
      <XPNotification
        xp={xpGained}
        isVisible={showXPNotification}
        onComplete={() => setShowXPNotification(false)}
      />

      {/* Streak Celebration */}
      <StreakCelebration
        streak={streakData.currentStreak}
        isVisible={showStreakCelebration}
        onComplete={() => setShowStreakCelebration(false)}
        type={celebrationType}
      />
    </div>
  );
}
