// Utility to clear LocalStorage for testing
// This will reset all app data

export const clearAllData = (): boolean => {
  try {
    if (typeof window === 'undefined') return false;
    
    // Clear all app-related data
    localStorage.removeItem('xp-todo-tasks');
    localStorage.removeItem('xp-todo-daily-stats');
    localStorage.removeItem('xp-todo-streak-data');
    localStorage.removeItem('xp-todo-settings');
    localStorage.removeItem('xp-todo-storage');
    
    console.log('All app data cleared from LocalStorage');
    return true;
  } catch (error) {
    console.error('Failed to clear LocalStorage:', error);
    return false;
  }
};

// Auto-clear on import (for development)
if (typeof window !== 'undefined') {
  // Uncomment the line below to clear data on page load
  // clearAllData();
}
