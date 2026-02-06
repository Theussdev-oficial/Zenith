# Life Manager App - Architecture Document

## Overview

This document outlines the architecture, data models, and API structure for the Life Manager App. The app uses a local-first approach with optional cloud sync capabilities.

## Technology Stack

- **Frontend**: React Native with Expo SDK 54
- **State Management**: React Context + AsyncStorage (local) or tRPC + Database (cloud)
- **Styling**: NativeWind (Tailwind CSS)
- **Backend**: Express.js + tRPC + Drizzle ORM
- **Database**: MySQL (optional, for cloud sync)
- **Storage**: AsyncStorage (local) or S3 (file uploads)

## Data Models

### Core Entities

#### 1. User (Optional - only if using authentication)
```
- id: number (PK)
- openId: string (OAuth ID)
- name: string
- email: string
- role: "user" | "admin"
- createdAt: timestamp
- updatedAt: timestamp
```

#### 2. Habit
```
- id: number (PK)
- userId: number (FK) - optional for local-only
- title: string
- description: string
- frequency: "daily" | "weekly" | "monthly"
- category: string (e.g., "Health", "Productivity")
- color: string (hex color)
- icon: string (icon name)
- startDate: timestamp
- targetDays: number (days per week/month)
- isActive: boolean
- createdAt: timestamp
- updatedAt: timestamp
```

#### 3. HabitCompletion
```
- id: number (PK)
- habitId: number (FK)
- userId: number (FK) - optional
- completedDate: date
- notes: string (optional)
- createdAt: timestamp
```

#### 4. Task
```
- id: number (PK)
- userId: number (FK) - optional
- title: string
- description: string
- priority: "low" | "medium" | "high"
- status: "pending" | "in_progress" | "completed"
- dueDate: date (optional)
- tags: string[] (JSON array)
- category: string (optional)
- isRecurring: boolean
- recurringPattern: string (optional - cron-like)
- completedAt: timestamp (optional)
- createdAt: timestamp
- updatedAt: timestamp
```

#### 5. Goal
```
- id: number (PK)
- userId: number (FK) - optional
- title: string
- description: string
- category: string (e.g., "Health", "Finance", "Career")
- targetDate: date
- progress: number (0-100)
- status: "active" | "completed" | "archived"
- milestones: Milestone[] (JSON array)
- createdAt: timestamp
- updatedAt: timestamp
```

#### 6. Milestone
```
- id: number (PK)
- goalId: number (FK)
- title: string
- targetDate: date
- completed: boolean
- completedAt: timestamp (optional)
- order: number
```

#### 7. DiaryEntry
```
- id: number (PK)
- userId: number (FK) - optional
- date: date
- mood: string (emoji or mood value)
- content: string (rich text)
- tags: string[] (JSON array)
- photos: string[] (JSON array - file paths or URLs)
- createdAt: timestamp
- updatedAt: timestamp
```

#### 8. Note
```
- id: number (PK)
- userId: number (FK) - optional
- title: string
- content: string (rich text)
- category: string (optional)
- tags: string[] (JSON array)
- isPinned: boolean
- color: string (optional - hex color)
- createdAt: timestamp
- updatedAt: timestamp
```

#### 9. Transaction (Financial)
```
- id: number (PK)
- userId: number (FK) - optional
- type: "income" | "expense"
- amount: decimal(10, 2)
- category: string (e.g., "Food", "Transport", "Entertainment")
- description: string
- date: date
- paymentMethod: string (e.g., "cash", "card", "transfer")
- tags: string[] (JSON array)
- createdAt: timestamp
- updatedAt: timestamp
```

#### 10. Budget
```
- id: number (PK)
- userId: number (FK) - optional
- category: string
- monthYear: string (YYYY-MM format)
- limit: decimal(10, 2)
- spent: decimal(10, 2) (calculated)
- createdAt: timestamp
- updatedAt: timestamp
```

#### 11. ProductivitySession
```
- id: number (PK)
- userId: number (FK) - optional
- activity: string (e.g., "Pomodoro", "Focus Session")
- duration: number (seconds)
- focusTime: number (seconds - actual focused time)
- breaks: number (count)
- date: date
- notes: string (optional)
- createdAt: timestamp
```

#### 12. LifeTrick
```
- id: number (PK)
- title: string
- content: string
- category: string (e.g., "Health", "Finance", "Productivity")
- tags: string[] (JSON array)
- isFavorite: boolean (per user - stored locally)
- source: string (optional - attribution)
- createdAt: timestamp
```

## Local Storage Strategy

### AsyncStorage Keys

```
@life_manager:habits = JSON array of habits
@life_manager:habit_completions = JSON array of completions
@life_manager:tasks = JSON array of tasks
@life_manager:goals = JSON array of goals
@life_manager:diary_entries = JSON array of diary entries
@life_manager:notes = JSON array of notes
@life_manager:transactions = JSON array of transactions
@life_manager:budgets = JSON array of budgets
@life_manager:productivity_sessions = JSON array of sessions
@life_manager:settings = JSON object with user settings
@life_manager:favorite_tricks = JSON array of favorite trick IDs
```

## State Management

### Context Structure

```
AppContext
├── HabitsContext
│   ├── habits: Habit[]
│   ├── completions: HabitCompletion[]
│   ├── addHabit()
│   ├── updateHabit()
│   ├── deleteHabit()
│   └── checkInHabit()
├── TasksContext
│   ├── tasks: Task[]
│   ├── addTask()
│   ├── updateTask()
│   ├── deleteTask()
│   └── completeTask()
├── GoalsContext
│   ├── goals: Goal[]
│   ├── addGoal()
│   ├── updateGoal()
│   ├── deleteGoal()
│   └── updateProgress()
├── DiaryContext
│   ├── entries: DiaryEntry[]
│   ├── addEntry()
│   ├── updateEntry()
│   └── deleteEntry()
├── FinancialContext
│   ├── transactions: Transaction[]
│   ├── budgets: Budget[]
│   ├── addTransaction()
│   ├── updateTransaction()
│   └── deleteTransaction()
├── NotesContext
│   ├── notes: Note[]
│   ├── addNote()
│   ├── updateNote()
│   └── deleteNote()
├── ProductivityContext
│   ├── sessions: ProductivitySession[]
│   ├── currentSession: ProductivitySession | null
│   ├── startSession()
│   ├── endSession()
│   └── pauseSession()
└── SettingsContext
    ├── theme: "light" | "dark" | "auto"
    ├── notifications: boolean
    ├── currency: string
    └── updateSetting()
```

## API Routes (tRPC)

### Public Routes
- `health` - Server health check
- `lifeTricks.list` - Get all life tricks
- `lifeTricks.search` - Search tricks by category/tag

### Protected Routes (if using authentication)

#### Habits
- `habits.list` - Get user's habits
- `habits.create` - Create new habit
- `habits.update` - Update habit
- `habits.delete` - Delete habit
- `habits.checkIn` - Mark habit as completed
- `habits.getStats` - Get habit statistics

#### Tasks
- `tasks.list` - Get user's tasks
- `tasks.create` - Create new task
- `tasks.update` - Update task
- `tasks.delete` - Delete task
- `tasks.complete` - Mark task as completed
- `tasks.getStats` - Get task statistics

#### Goals
- `goals.list` - Get user's goals
- `goals.create` - Create new goal
- `goals.update` - Update goal
- `goals.delete` - Delete goal
- `goals.updateProgress` - Update goal progress
- `goals.getStats` - Get goal statistics

#### Diary
- `diary.list` - Get user's diary entries
- `diary.create` - Create new entry
- `diary.update` - Update entry
- `diary.delete` - Delete entry
- `diary.search` - Search entries by date/keyword

#### Financial
- `financial.transactions.list` - Get transactions
- `financial.transactions.create` - Create transaction
- `financial.transactions.update` - Update transaction
- `financial.transactions.delete` - Delete transaction
- `financial.budgets.list` - Get budgets
- `financial.budgets.create` - Create budget
- `financial.getStats` - Get financial statistics

#### Notes
- `notes.list` - Get user's notes
- `notes.create` - Create new note
- `notes.update` - Update note
- `notes.delete` - Delete note
- `notes.search` - Search notes

#### Productivity
- `productivity.sessions.list` - Get sessions
- `productivity.sessions.create` - Create session
- `productivity.sessions.end` - End session
- `productivity.getStats` - Get productivity statistics

## Sync Strategy

### Local-First Approach (Default)
1. All data stored in AsyncStorage
2. Operations are synchronous and instant
3. No network dependency
4. Data persists across app sessions

### Cloud Sync (Optional)
1. User authenticates with Manus OAuth
2. Data synced to server on every change
3. Offline changes queued and synced when online
4. Cross-device sync enabled

## Performance Considerations

- **Pagination**: Implement for large lists (habits, tasks, transactions)
- **Caching**: Use React Query for server data
- **Indexing**: Add indexes on frequently queried fields (userId, date)
- **Lazy Loading**: Load data on demand for diary entries and transactions
- **Compression**: Compress large JSON data before storage

## Security Considerations

- **Sensitive Data**: Use expo-secure-store for sensitive data
- **Encryption**: Encrypt financial data if storing locally
- **Validation**: Validate all user inputs with Zod schemas
- **Authorization**: Verify user ownership of data in protected routes
- **HTTPS**: All API calls use HTTPS

## Error Handling

- **Network Errors**: Graceful degradation with offline mode
- **Validation Errors**: Clear user feedback with specific error messages
- **Data Conflicts**: Last-write-wins strategy for sync conflicts
- **Recovery**: Implement data backup and restore functionality
