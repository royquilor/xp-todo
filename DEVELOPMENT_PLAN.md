# XP Todo Timer - Development Plan

## Project Overview
A gamified todo list app with three focus areas (Creator, Client, Life) using 30-minute timers, XP system, and streak tracking. Built with Next.js, shadcn/ui, and Tailwind CSS following the Functional Minimal Tech design philosophy.

---

## Phase 1: Project Setup & Core Infrastructure
**Duration:** 1-2 days  
**Goal:** Establish project foundation and basic structure

### Tasks:
- [ ] Initialize Next.js project with TypeScript
- [ ] Install and configure shadcn/ui components
- [ ] Setup Tailwind CSS with design system tokens
- [ ] Configure Geist Mono font (monospace)
- [ ] Create basic project structure (`/components`, `/lib`, `/store`, `/types`)
- [ ] Setup LocalStorage utilities for data persistence
- [ ] Create basic layout with header (date/time display)
- [ ] Implement UK timezone handling (GMT/BST)

### Deliverables:
- Working Next.js app with design system foundation
- LocalStorage data management utilities
- Basic layout structure
- Timezone-aware date/time display

---

## Phase 2: UI Components & Layout Structure
**Duration:** 2-3 days  
**Goal:** Build core UI components following design system principles

### Tasks:
- [ ] Create section navigation (Creator, Client, Life tabs)
- [ ] Build task list components (compact rows, no borders)
- [ ] Implement collapsible section layout (progressive disclosure)
- [ ] Create timer display component (circular progress indicator)
- [ ] Build task input/editing components
- [ ] Add status labels and progress indicators
- [ ] Implement subtle animations (150-200ms max)
- [ ] Create responsive layout for mobile/desktop

### Deliverables:
- Complete UI component library
- Three-section navigation system
- Task management interface
- Timer display components
- Mobile-responsive design

---

## Phase 3: Timer Functionality & Task Management
**Duration:** 2-3 days  
**Goal:** Implement core timer and task management features

### Tasks:
- [ ] Build 30-minute timer with React hooks
- [ ] Implement task CRUD operations (Create, Read, Update, Delete)
- [ ] Add task completion tracking
- [ ] Create timer start/pause/stop functionality
- [ ] Implement task validation (max 6 tasks per section)
- [ ] Add timer completion notifications
- [ ] Build task editing interface
- [ ] Implement LocalStorage persistence for tasks

### Deliverables:
- Fully functional timer system
- Complete task management
- Data persistence
- Task completion workflow

---

## Phase 4: XP System & Gamification
**Duration:** 2-3 days  
**Goal:** Add XP system and basic gamification elements

### Tasks:
- [ ] Implement XP calculation system (+10 XP per task)
- [ ] Create XP display components (task, section, daily total)
- [ ] Add XP gain animations and notifications
- [ ] Build XP configuration system (customizable base XP)
- [ ] Implement section XP aggregation
- [ ] Add daily XP tracking and display
- [ ] Create XP history storage
- [ ] Add XP gain sound effects (optional)

### Deliverables:
- Complete XP system
- XP display and tracking
- Gamification feedback
- Configurable XP settings

---

## Phase 5: Streak Tracking & Bonuses
**Duration:** 2-3 days  
**Goal:** Implement streak system and weekly bonuses

### Tasks:
- [ ] Build daily streak calculation logic
- [ ] Create streak display (calendar dots, counter)
- [ ] Implement weekly streak bonus system (+50 XP for 5-day streaks)
- [ ] Add streak reset functionality
- [ ] Create streak progress visualization
- [ ] Implement streak persistence in LocalStorage
- [ ] Add streak milestone celebrations
- [ ] Build streak statistics display

### Deliverables:
- Complete streak tracking system
- Weekly bonus calculations
- Streak visualization
- Streak persistence and statistics

---

## Phase 6: Polish, Quotes API & Final Features
**Duration:** 2-3 days  
**Goal:** Add final features and polish the user experience

### Tasks:
- [ ] Integrate inspirational quotes API (ZenQuotes.io)
- [ ] Add quote fallback system (local JSON)
- [ ] Implement quote refresh functionality
- [ ] Add final UI polish and micro-interactions
- [ ] Create loading states and error handling
- [ ] Add keyboard shortcuts for power users
- [ ] Implement data export functionality
- [ ] Add accessibility improvements
- [ ] Create onboarding flow for new users
- [ ] Add settings panel for customization

### Deliverables:
- Complete app with all features
- Quotes integration
- Polished user experience
- Accessibility compliance
- Data export capabilities

---

## Technical Architecture

### Core Technologies:
- **Framework:** Next.js 14+ with App Router
- **UI Library:** shadcn/ui components
- **Styling:** Tailwind CSS with design system tokens
- **State Management:** Zustand for global state
- **Storage:** LocalStorage for data persistence
- **Font:** Geist Mono (monospace)
- **Timezone:** UK timezone (GMT/BST) handling

### Key Components:
- `TimerProvider` - Timer state management
- `TaskManager` - Task CRUD operations
- `XPCalculator` - XP and streak calculations
- `QuoteService` - Inspirational quotes API
- `StorageService` - LocalStorage utilities

### Data Structure:
```typescript
interface Task {
  id: string;
  title: string;
  section: 'creator' | 'client' | 'life';
  completed: boolean;
  completedAt?: Date;
  xp: number;
}

interface DailyStats {
  date: string;
  totalXP: number;
  tasksCompleted: number;
  streak: number;
}
```

---

## Success Criteria

### Phase 1-2 (Foundation):
- [ ] App loads with proper design system
- [ ] Three sections are navigable
- [ ] Basic layout is responsive

### Phase 3-4 (Core Features):
- [ ] Timer works for 30-minute sessions
- [ ] Tasks can be created, edited, and completed
- [ ] XP is calculated and displayed correctly

### Phase 5-6 (Gamification & Polish):
- [ ] Streaks are tracked accurately
- [ ] Weekly bonuses are awarded
- [ ] Quotes are displayed and refreshed
- [ ] App feels polished and complete

---

## Risk Mitigation

### Technical Risks:
- **LocalStorage limitations:** Implement data compression and cleanup
- **Timer accuracy:** Use high-precision timers and fallback mechanisms
- **API reliability:** Implement robust fallback systems for quotes

### UX Risks:
- **Complexity creep:** Stick to core features, defer nice-to-haves
- **Performance:** Optimize for mobile devices and slow connections
- **Data loss:** Implement robust backup and recovery systems

---

## Future Enhancements (Post-MVP)
- Level system with XP thresholds
- Dark mode toggle
- Sound effects and haptic feedback
- Data export and import
- Social sharing features
- Advanced analytics and insights
- Recurring task scheduling
- Team collaboration features

---

## Development Guidelines

### Code Quality:
- Follow TypeScript best practices
- Write comprehensive comments
- Keep components under 200 lines
- Use meaningful variable names
- Implement proper error handling

### Design Consistency:
- Follow shadcn/ui component patterns
- Use design system tokens exclusively
- Maintain 8px baseline grid
- Keep animations subtle (150-200ms)
- Ensure accessibility compliance

### Testing Strategy:
- Test timer accuracy across devices
- Verify LocalStorage persistence
- Test streak calculations edge cases
- Validate XP calculations
- Test responsive design breakpoints

---

*This development plan follows the Functional Minimal Tech philosophy: simple, focused, and designed to ship quickly while maintaining high quality.*
