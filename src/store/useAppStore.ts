// Zustand store for XP Todo Timer app state management
// Centralized state with persistence and computed values

import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { 
  Task, 
  DailyStats, 
  AppState, 
  Section,
  DEFAULT_SETTINGS 
} from '@/types';
import { 
  taskStorage, 
  dailyStatsStorage, 
  streakStorage, 
  settingsStorage,
  storage,
  getTodayString,
  migrateData
} from '@/lib/storage';

interface AppStore extends AppState {
  // Actions
  addTask: (title: string, section: Section) => void;
  initializeDefaultTasks: (section: Section) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
  deleteTask: (id: string) => void;
  completeTask: (id: string) => void;
  setCurrentSection: (section: Section) => void;
  
        // Timer actions
        startTimer: (taskId: string) => void;
        pauseTimer: () => void;
        stopTimer: () => void;
        resetTimer: () => void;
        tickTimer: () => void;
        
        // Individual task timer actions
        startTaskTimer: (taskId: string) => void;
        pauseTaskTimer: (taskId: string) => void;
        stopTaskTimer: (taskId: string) => void;
        resetTaskTimer: (taskId: string) => void;
        tickTaskTimers: () => void;
  
  // XP and streak actions
  calculateDailyXP: () => number;
  updateStreak: () => void;
  resetDailyStats: () => void;
  
  // Settings actions
  updateSettings: (settings: Partial<typeof DEFAULT_SETTINGS>) => void;
  
  // Data persistence
  loadData: () => void;
  saveData: () => void;
  clearAllData: () => void;
}

// Initial state
const initialState: AppState = {
  tasks: [],
  dailyStats: {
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
  },
  streakData: {
    currentStreak: 0,
    longestStreak: 0,
    completedDates: [],
    dailyActivity: {},
  },
  timer: {
    isRunning: false,
    timeRemaining: DEFAULT_SETTINGS.timerDuration,
    totalTime: DEFAULT_SETTINGS.timerDuration,
  },
  currentSection: 'creator',
  settings: DEFAULT_SETTINGS,
};

export const useAppStore = create<AppStore>()(
  devtools(
    persist(
      (set, get) => ({
        ...initialState,

        // Task management actions
        addTask: (title: string, section: Section) => {
          const state = get();
          const sectionTasks = state.tasks.filter(task => task.section === section);
          
          // Check if section has reached max tasks
          if (sectionTasks.length >= 6) {
            console.warn(`Maximum tasks reached for ${section} section`);
            return;
          }

          const newTask: Task = {
            id: crypto.randomUUID(),
            title: title.trim() || `Task ${sectionTasks.length + 1}`,
            section,
            completed: false,
            xp: state.settings.baseXP,
            createdAt: new Date(),
            updatedAt: new Date(),
            timerState: {
              isRunning: false,
              timeRemaining: state.settings.timerDuration,
              totalTime: state.settings.timerDuration,
            },
          };

          set((state) => ({
            tasks: [...state.tasks, newTask],
          }));

          // Auto-save
          get().saveData();
        },

        // Initialize default tasks for a section
        initializeDefaultTasks: (section: Section) => {
          const state = get();
          const sectionTasks = state.tasks.filter(task => task.section === section);
          
          if (sectionTasks.length === 0) {
            const defaultTasks: Task[] = Array.from({ length: 6 }, (_, i) => ({
              id: crypto.randomUUID(),
              title: `Task ${i + 1}`,
              section,
              completed: false,
              xp: state.settings.baseXP,
              createdAt: new Date(),
              updatedAt: new Date(),
              timerState: {
                isRunning: false,
                timeRemaining: state.settings.timerDuration,
                totalTime: state.settings.timerDuration,
              },
            }));

            set((state) => ({
              tasks: [...state.tasks, ...defaultTasks],
            }));

            // Auto-save
            get().saveData();
          }
        },

        updateTask: (id: string, updates: Partial<Task>) => {
          set((state) => ({
            tasks: state.tasks.map(task =>
              task.id === id
                ? { ...task, ...updates, updatedAt: new Date() }
                : task
            ),
          }));

          // Auto-save
          get().saveData();
        },

        deleteTask: (id: string) => {
          set((state) => ({
            tasks: state.tasks.filter(task => task.id !== id),
          }));

          // Auto-save
          get().saveData();
        },

        completeTask: (id: string) => {
          const state = get();
          const task = state.tasks.find(t => t.id === id);
          
          if (!task || task.completed) {
            return;
          }

          const now = new Date();
          const today = getTodayString();

          // Update task
          set((state) => ({
            tasks: state.tasks.map(t =>
              t.id === id
                ? { ...t, completed: true, completedAt: now, updatedAt: now }
                : t
            ),
          }));

          // Update daily stats
          const newDailyStats: DailyStats = {
            ...state.dailyStats,
            date: today,
            totalXP: state.dailyStats.totalXP + task.xp,
            tasksCompleted: state.dailyStats.tasksCompleted + 1,
            sectionXP: {
              ...state.dailyStats.sectionXP,
              [task.section]: state.dailyStats.sectionXP[task.section] + task.xp,
            },
          };

          set({ dailyStats: newDailyStats });

          // Update streak
          get().updateStreak();

          // Auto-save
          get().saveData();
        },

        setCurrentSection: (section: Section) => {
          set({ currentSection: section });
        },

        // Timer actions
        startTimer: (taskId: string) => {
          const state = get();
          const task = state.tasks.find(t => t.id === taskId);
          if (!task || task.completed) return;

          set({
            timer: {
              ...state.timer,
              isRunning: true,
              currentTaskId: taskId,
            },
          });
        },

        pauseTimer: () => {
          set((state) => ({
            timer: {
              ...state.timer,
              isRunning: false,
            },
          }));
        },

        stopTimer: () => {
          set((state) => ({
            timer: {
              ...state.timer,
              isRunning: false,
              currentTaskId: undefined,
            },
          }));
        },

        resetTimer: () => {
          set((state) => ({
            timer: {
              ...state.timer,
              timeRemaining: state.timer.totalTime,
              isRunning: false,
              currentTaskId: undefined,
            },
          }));
        },

        tickTimer: () => {
          set((state) => {
            if (!state.timer.isRunning || state.timer.timeRemaining <= 0) {
              return state;
            }

            const newTimeRemaining = state.timer.timeRemaining - 1;
            
            // Timer completed
            if (newTimeRemaining <= 0) {
              // Auto-complete the current task
              if (state.timer.currentTaskId) {
                get().completeTask(state.timer.currentTaskId);
              }
              
              return {
                ...state,
                timer: {
                  ...state.timer,
                  isRunning: false,
                  timeRemaining: 0,
                  currentTaskId: undefined,
                },
              };
            }

            return {
              ...state,
              timer: {
                ...state.timer,
                timeRemaining: newTimeRemaining,
              },
            };
          });
        },

        // Individual task timer actions
        startTaskTimer: (taskId: string) => {
          set((state) => ({
            tasks: state.tasks.map(task =>
              task.id === taskId
                ? {
                    ...task,
                    timerState: {
                      ...task.timerState,
                      isRunning: true,
                    },
                  }
                : task
            ),
          }));
        },

        pauseTaskTimer: (taskId: string) => {
          set((state) => ({
            tasks: state.tasks.map(task =>
              task.id === taskId
                ? {
                    ...task,
                    timerState: {
                      ...task.timerState,
                      isRunning: false,
                    },
                  }
                : task
            ),
          }));
        },

        stopTaskTimer: (taskId: string) => {
          set((state) => ({
            tasks: state.tasks.map(task =>
              task.id === taskId
                ? {
                    ...task,
                    timerState: {
                      ...task.timerState,
                      isRunning: false,
                      timeRemaining: task.timerState.totalTime,
                    },
                  }
                : task
            ),
          }));
        },

        resetTaskTimer: (taskId: string) => {
          set((state) => ({
            tasks: state.tasks.map(task =>
              task.id === taskId
                ? {
                    ...task,
                    timerState: {
                      ...task.timerState,
                      isRunning: false,
                      timeRemaining: task.timerState.totalTime,
                    },
                  }
                : task
            ),
          }));
        },

        tickTaskTimers: () => {
          const state = get();
          const completedTaskIds: string[] = [];
          
          const updatedTasks = state.tasks.map(task => {
            if (!task.timerState.isRunning || task.timerState.timeRemaining <= 0) {
              return task;
            }

            const newTimeRemaining = task.timerState.timeRemaining - 1;
            
            // Timer completed - mark for completion
            if (newTimeRemaining <= 0) {
              completedTaskIds.push(task.id);
              return {
                ...task,
                timerState: {
                  ...task.timerState,
                  isRunning: false,
                  timeRemaining: 0,
                },
              };
            }

            return {
              ...task,
              timerState: {
                ...task.timerState,
                timeRemaining: newTimeRemaining,
              },
            };
          });

          // Update tasks first
          set({ ...state, tasks: updatedTasks });

          // Then complete tasks outside of set() to avoid state conflicts
          completedTaskIds.forEach(taskId => {
            get().completeTask(taskId);
          });
        },

        // XP and streak calculations
        calculateDailyXP: () => {
          const state = get();
          return state.dailyStats.totalXP;
        },

        updateStreak: () => {
          const state = get();
          const today = getTodayString();
          const newStreakData = { ...state.streakData };

          // Check if we already completed a task today
          if (!newStreakData.completedDates.includes(today)) {
            newStreakData.completedDates.push(today);
          }

          // Calculate current streak
          const completedDates = newStreakData.completedDates
            .sort()
            .reverse(); // Most recent first

          let currentStreak = 0;
          let checkDate = new Date(today);

          for (const dateStr of completedDates) {
            const date = new Date(dateStr);
            const diffTime = checkDate.getTime() - date.getTime();
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

            if (diffDays === 0 || diffDays === 1) {
              currentStreak++;
              checkDate = new Date(date);
              checkDate.setDate(checkDate.getDate() - 1);
            } else {
              break;
            }
          }

          newStreakData.currentStreak = currentStreak;
          newStreakData.longestStreak = Math.max(
            newStreakData.longestStreak,
            currentStreak
          );
          newStreakData.lastCompletedDate = today;

          set({ streakData: newStreakData });
        },

        resetDailyStats: () => {
          const today = getTodayString();
          set({
            dailyStats: {
              date: today,
              totalXP: 0,
              tasksCompleted: 0,
              streak: 0,
              weeklyBonusEarned: false,
              sectionXP: {
                creator: 0,
                client: 0,
                life: 0,
              },
            },
          });
        },

        // Settings actions
        updateSettings: (newSettings: Partial<typeof DEFAULT_SETTINGS>) => {
          set((state) => ({
            settings: { ...state.settings, ...newSettings },
          }));
          get().saveData();
        },

        // Data persistence
        loadData: () => {
          try {
            // Run migration first to ensure data compatibility
            migrateData();
            
            const tasks = taskStorage.load();
            const dailyStats = dailyStatsStorage.load();
            const streakData = streakStorage.load();
            const settings = settingsStorage.load();

            set({
              tasks,
              dailyStats,
              streakData,
              settings,
            });
          } catch (error) {
            console.error('Failed to load data:', error);
          }
        },

        saveData: () => {
          try {
            const state = get();
            taskStorage.save(state.tasks);
            dailyStatsStorage.save(state.dailyStats);
            streakStorage.save(state.streakData);
            settingsStorage.save(state.settings);
          } catch (error) {
            console.error('Failed to save data:', error);
          }
        },

        clearAllData: () => {
          try {
            // Clear localStorage
            storage.clearAll();
            
            // Reset to initial state
            set(initialState);
            
            console.log('All data cleared successfully');
          } catch (error) {
            console.error('Failed to clear data:', error);
          }
        },
      }),
      {
        name: 'xp-todo-storage',
        partialize: (state) => ({
          tasks: state.tasks,
          dailyStats: state.dailyStats,
          streakData: state.streakData,
          settings: state.settings,
        }),
      }
    ),
    {
      name: 'xp-todo-store',
    }
  )
);
