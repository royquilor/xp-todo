// Task list component with 6 default tasks and circular progress buttons
// Following Functional Minimal Tech design principles

'use client';

import { Section } from '@/types';
import { useAppStore } from '@/store/useAppStore';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus } from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { TaskItem } from './task-item';

interface TaskListProps {
  section: Section;
  className?: string;
}

export function TaskList({ section, className }: TaskListProps) {
  const { tasks, addTask, updateTask, initializeDefaultTasks } = useAppStore();
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [isAddingTask, setIsAddingTask] = useState(false);

  const sectionTasks = tasks.filter(task => task.section === section);
  const completedTasks = sectionTasks.filter(task => task.completed);
  const pendingTasks = sectionTasks.filter(task => !task.completed);

  // Initialize default tasks if none exist
  useEffect(() => {
    initializeDefaultTasks(section);
  }, [section, initializeDefaultTasks]);

  const handleAddTask = () => {
    if (newTaskTitle.trim()) {
      addTask(newTaskTitle.trim(), section);
      setNewTaskTitle('');
      setIsAddingTask(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleAddTask();
    } else if (e.key === 'Escape') {
      setIsAddingTask(false);
      setNewTaskTitle('');
    }
  };

  return (
    <div className={cn('space-y-1', className)}>
      {/* Section Header */}
      <div className="flex items-center justify-between py-2">
        <h2 className="text-lg font-semibold text-foreground capitalize">
          {section} Tasks
        </h2>
        <span className="text-sm text-muted-foreground">
          {pendingTasks.length} tasks
        </span>
      </div>

      {/* Pending Tasks */}
      {pendingTasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onUpdate={(title) => updateTask(task.id, { title })}
        />
      ))}


      {/* Add Task Button - Only show if less than 6 tasks */}
      {!isAddingTask && sectionTasks.length < 6 && (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsAddingTask(true)}
          className="w-full justify-start text-muted-foreground hover:text-foreground"
        >
          <Plus className="h-4 w-4 mr-2" />
          Add Task {sectionTasks.length + 1}
        </Button>
      )}

      {/* Add Task Input */}
      {isAddingTask && (
        <div className="flex items-center space-x-2 animate-fade-in">
          <Input
            value={newTaskTitle}
            onChange={(e) => setNewTaskTitle(e.target.value)}
            onKeyDown={handleKeyPress}
            placeholder={`Task ${sectionTasks.length + 1}`}
            className="flex-1"
            autoFocus
          />
          <Button size="sm" onClick={handleAddTask}>
            Add
          </Button>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => {
              setIsAddingTask(false);
              setNewTaskTitle('');
            }}
          >
            Cancel
          </Button>
        </div>
      )}

      {/* Completed Tasks */}
      {completedTasks.length > 0 && (
        <div className="pt-6 mt-6 border-t border-border/30">
          <div className="text-xs text-muted-foreground mb-3 font-medium">
            Completed ({completedTasks.length})
          </div>
          {completedTasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onUpdate={(title) => updateTask(task.id, { title })}
              isCompleted
            />
          ))}
        </div>
      )}

    </div>
  );
}
