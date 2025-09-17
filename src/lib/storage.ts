// LocalStorage utilities for XP Todo Timer
// Handles data persistence with error handling and fallbacks

import { Task, DailyStats, StreakData, DEFAULT_SETTINGS } from '@/types';

const STORAGE_KEYS = {
  TASKS: 'xp-todo-tasks',
  DAILY_STATS: 'xp-todo-daily-stats',
  STREAK_DATA: 'xp-todo-streak-data',
  SETTINGS: 'xp-todo-settings',
  APP_STATE: 'xp-todo-app-state',
} as const;

// Generic storage functions with error handling
export const storage = {
  // Save data to localStorage with error handling
  setItem: <T>(key: string, value: T): boolean => {
    try {
      if (typeof window === 'undefined') return false;
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (error) {
      console.error(`Failed to save ${key} to localStorage:`, error);
      return false;
    }
  },

  // Get data from localStorage with error handling
  getItem: <T>(key: string, defaultValue: T): T => {
    try {
      if (typeof window === 'undefined') return defaultValue;
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.error(`Failed to load ${key} from localStorage:`, error);
      return defaultValue;
    }
  },

  // Remove item from localStorage
  removeItem: (key: string): boolean => {
    try {
      if (typeof window === 'undefined') return false;
      localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error(`Failed to remove ${key} from localStorage:`, error);
      return false;
    }
  },

  // Clear all app data
  clearAll: (): boolean => {
    try {
      if (typeof window === 'undefined') return false;
      Object.values(STORAGE_KEYS).forEach(key => {
        localStorage.removeItem(key);
      });
      return true;
    } catch (error) {
      console.error('Failed to clear localStorage:', error);
      return false;
    }
  },
};

// Specific data persistence functions
export const taskStorage = {
  save: (tasks: Task[]): boolean => {
    return storage.setItem(STORAGE_KEYS.TASKS, tasks);
  },

  load: (): Task[] => {
    const defaultTasks: Task[] = [];
    const savedTasks = storage.getItem(STORAGE_KEYS.TASKS, defaultTasks);
    
    // Convert date strings back to Date objects
    return savedTasks.map(task => ({
      ...task,
      createdAt: new Date(task.createdAt),
      updatedAt: new Date(task.updatedAt),
      completedAt: task.completedAt ? new Date(task.completedAt) : undefined,
    }));
  },
};

export const dailyStatsStorage = {
  save: (stats: DailyStats): boolean => {
    return storage.setItem(STORAGE_KEYS.DAILY_STATS, stats);
  },

  load: (): DailyStats => {
    const defaultStats: DailyStats = {
      date: getTodayString(),
      totalXP: 0,
      tasksCompleted: 0,
      streak: 0,
      weeklyBonusEarned: false,
      sectionXP: {
        creator: 0,
        client: 0,
        life: 0,
      },
    };
    
    const storedStats = storage.getItem(STORAGE_KEYS.DAILY_STATS, defaultStats);
    const today = getTodayString();
    
    // If the stored stats are from a different day, reset to today's defaults
    if (storedStats.date !== today) {
      return defaultStats;
    }
    
    return storedStats;
  },
};

export const streakStorage = {
  save: (streakData: StreakData): boolean => {
    return storage.setItem(STORAGE_KEYS.STREAK_DATA, streakData);
  },

  load: (): StreakData => {
    const defaultStreak: StreakData = {
      currentStreak: 0,
      longestStreak: 0,
      completedDates: [],
      dailyActivity: {},
    };
    return storage.getItem(STORAGE_KEYS.STREAK_DATA, defaultStreak);
  },
};

export const settingsStorage = {
  save: (settings: typeof DEFAULT_SETTINGS): boolean => {
    return storage.setItem(STORAGE_KEYS.SETTINGS, settings);
  },

  load: (): typeof DEFAULT_SETTINGS => {
    return storage.getItem(STORAGE_KEYS.SETTINGS, DEFAULT_SETTINGS);
  },
};

// Utility functions
export const getTodayString = (): string => {
  const now = new Date();
  // Convert to UK timezone
  const ukTime = new Date(now.toLocaleString("en-US", { timeZone: "Europe/London" }));
  return ukTime.toISOString().split('T')[0];
};

export const getCurrentTime = (): string => {
  const now = new Date();
  // Convert to UK timezone
  const ukTime = new Date(now.toLocaleString("en-US", { timeZone: "Europe/London" }));
  return ukTime.toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  });
};

export const getCurrentDate = (): string => {
  const now = new Date();
  // Convert to UK timezone
  const ukTime = new Date(now.toLocaleString("en-US", { timeZone: "Europe/London" }));
  return ukTime.toLocaleDateString('en-GB', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

// Data migration utilities
export const migrateData = (): boolean => {
  try {
    // Check if we need to migrate from old format
    const tasks = taskStorage.load();
    const stats = dailyStatsStorage.load();
    const streak = streakStorage.load();
    const settings = settingsStorage.load();

    // Ensure all data is in correct format
    const migratedTasks = tasks.map(task => ({
      ...task,
      createdAt: task.createdAt instanceof Date ? task.createdAt : new Date(task.createdAt),
      updatedAt: task.updatedAt instanceof Date ? task.updatedAt : new Date(task.updatedAt),
      completedAt: task.completedAt ? (task.completedAt instanceof Date ? task.completedAt : new Date(task.completedAt)) : undefined,
      // Add timerState if it doesn't exist (for existing tasks)
      timerState: task.timerState || {
        isRunning: false,
        timeRemaining: settings.timerDuration, // Will be 10 seconds for testing
        totalTime: settings.timerDuration,
      },
    }));

    // Ensure dailyStats has weeklyBonusEarned property
    const migratedStats = {
      ...stats,
      weeklyBonusEarned: stats.weeklyBonusEarned ?? false,
    };

    // Ensure streakData has dailyActivity property
    const migratedStreak = {
      ...streak,
      dailyActivity: streak.dailyActivity ?? {},
    };

    // Save migrated data
    taskStorage.save(migratedTasks);
    dailyStatsStorage.save(migratedStats);
    streakStorage.save(migratedStreak);
    settingsStorage.save(settings);

    return true;
  } catch (error) {
    console.error('Data migration failed:', error);
    return false;
  }
};
