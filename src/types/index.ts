// Core types for XP Todo Timer app
// Following Functional Minimal Tech design philosophy

export type Section = 'creator' | 'client' | 'life';

export interface Task {
  id: string;
  title: string;
  section: Section;
  completed: boolean;
  completedAt?: Date;
  xp: number;
  createdAt: Date;
  updatedAt: Date;
  // Individual timer state for each task
  timerState: {
    isRunning: boolean;
    timeRemaining: number; // in seconds
    totalTime: number; // in seconds (1800 for 30 minutes)
  };
}

export interface DailyStats {
  date: string; // YYYY-MM-DD format
  totalXP: number;
  tasksCompleted: number;
  streak: number;
  weeklyBonusEarned: boolean;
  sectionXP: {
    creator: number;
    client: number;
    life: number;
  };
}

export interface StreakData {
  currentStreak: number;
  longestStreak: number;
  lastCompletedDate?: string;
  completedDates: string[]; // Array of YYYY-MM-DD dates
  dailyActivity: { [date: string]: boolean }; // Daily activity tracking
}

export interface TimerState {
  isRunning: boolean;
  timeRemaining: number; // in seconds
  totalTime: number; // in seconds (1800 for 30 minutes)
  currentTaskId?: string;
}

export interface AppState {
  tasks: Task[];
  dailyStats: DailyStats;
  streakData: StreakData;
  timer: TimerState;
  currentSection: Section;
  settings: typeof DEFAULT_SETTINGS;
}

export interface Quote {
  text: string;
  author: string;
  source?: string;
}

// Section configuration
export const SECTION_CONFIG = {
  creator: {
    label: 'Creator',
    description: 'Personal projects, templates, micro-SaaS',
    color: 'blue',
    maxTasks: 6,
  },
  client: {
    label: 'Client',
    description: 'Freelance or retainer work',
    color: 'green',
    maxTasks: 6,
  },
  life: {
    label: 'Life',
    description: 'Personal life, health, errands',
    color: 'purple',
    maxTasks: 6,
  },
} as const;

// Default settings
export const DEFAULT_SETTINGS = {
  baseXP: 10,
  weeklyBonusXP: 50,
  timezone: 'Europe/London', // UK timezone
  timerDuration: 10, // 10 seconds for testing (normally 30 * 60)
} as const;
