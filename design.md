# Life Manager App - Design Document

## Overview

A comprehensive life management application designed for iOS and Android, following Apple Human Interface Guidelines. The app helps users organize their life across multiple dimensions: habits, tasks, goals, finances, wellness, and productivity.

## Design Principles

- **Mobile-First**: Optimized for portrait orientation (9:16) and one-handed usage
- **Apple HIG Compliance**: Follows iOS design standards for consistency and familiarity
- **Minimalist Interface**: Clean, uncluttered design with clear visual hierarchy
- **Gesture-Based Navigation**: Intuitive swipe and tap interactions
- **Dark Mode Support**: Full support for light and dark themes

## Screen List

### 1. **Home / Dashboard**
- Overview of today's key metrics
- Quick access to main features
- Habit check-in cards
- Today's task count and progress
- Financial summary (balance, spending today)
- Motivational quote or life trick

### 2. **Habits Tab**
- List of active habits
- Habit completion status (today and streak)
- Add new habit button
- Habit detail view with history and statistics
- Edit/delete habit options

### 3. **Tasks Tab**
- List of tasks organized by priority (High, Medium, Low)
- Filter by status (Today, Upcoming, Completed)
- Quick add task button
- Task detail view with notes and due date
- Mark complete/incomplete toggle

### 4. **Goals Tab**
- List of active goals with progress bars
- Goal categories (Health, Finance, Personal, Career, etc.)
- Add new goal button
- Goal detail view with milestones and progress tracking
- Timeline view of goal progress

### 5. **Diary Tab**
- Calendar view with entries marked
- Daily entry editor (text, mood, tags)
- View past entries
- Search entries by date or keyword
- Mood tracking visualization

### 6. **Financial Tab**
- Account balance overview
- Income vs. Expenses chart (pie/bar)
- Transaction list
- Add income/expense button
- Budget tracking by category
- Monthly/yearly reports

### 7. **Notes Tab**
- List of notes with preview
- Add new note button
- Note categories/tags
- Search functionality
- Rich text editing

### 8. **Productivity Tab**
- Pomodoro timer
- Focus sessions tracker
- Productivity score
- Time tracking by activity
- Productivity tips and insights

### 9. **Life Tricks & Tips**
- Curated tips and life hacks
- Categories (Health, Finance, Productivity, Wellness)
- Save favorite tips
- Share tips functionality

### 10. **Settings Screen**
- Profile information
- Theme selection (Light/Dark/Auto)
- Notifications settings
- Data backup/restore
- About app
- Help & Support

## Primary Content and Functionality

### Home / Dashboard
- **Content**: Today's date, habit completion count, task count, financial summary, motivational message
- **Functionality**: Quick navigation to each module, habit check-in, view today's tasks

### Habits Module
- **Content**: Habit name, frequency, current streak, last completed date, completion history
- **Functionality**: Create habit, mark complete, view streak history, edit habit settings, delete habit

### Tasks Module
- **Content**: Task title, due date, priority level, completion status, tags
- **Functionality**: Create task, mark complete, edit task, delete task, set reminders, filter and sort

### Goals Module
- **Content**: Goal title, category, target date, current progress, milestones
- **Functionality**: Create goal, update progress, add milestones, track completion percentage, archive goal

### Diary Module
- **Content**: Date, mood, entry text, tags, photos (optional)
- **Functionality**: Create entry, edit entry, view calendar, search entries, mood statistics

### Financial Module
- **Content**: Account balance, transactions, categories, budgets, charts
- **Functionality**: Add income/expense, categorize transactions, set budgets, view reports, export data

### Notes Module
- **Content**: Note title, content, tags, creation date, last modified date
- **Functionality**: Create note, edit note, organize by tags, search, delete note

### Productivity Module
- **Content**: Timer display, session history, productivity score, focus time
- **Functionality**: Start/pause/stop timer, log activities, view statistics, set goals

## Key User Flows

### Flow 1: Daily Habit Check-In
1. User opens app → Home screen
2. Taps habit card or "Check In" button
3. Marks habits as completed
4. Receives streak update and encouragement
5. Returns to home with updated habit status

### Flow 2: Add New Task
1. User taps "+" button in Tasks tab
2. Enters task title and details
3. Sets priority and due date
4. Optionally adds tags and notes
5. Saves task → appears in task list

### Flow 3: Track Financial Spending
1. User navigates to Financial tab
2. Taps "Add Expense" button
3. Enters amount, category, and description
4. Saves transaction
5. Dashboard updates with new balance and charts

### Flow 4: Create and Track Goal
1. User taps "+" in Goals tab
2. Enters goal title, category, and target date
3. Sets milestones (optional)
4. Saves goal → appears in goal list
5. Updates progress as milestones are achieved

### Flow 5: Write Diary Entry
1. User navigates to Diary tab
2. Taps "+" or today's date
3. Selects mood emoji
4. Writes entry text
5. Adds tags (optional)
6. Saves entry → appears in calendar

## Color Choices

### Brand Colors
- **Primary**: #0A7EA4 (Teal) - Main accent for buttons and highlights
- **Secondary**: #6B5B95 (Purple) - For secondary actions
- **Success**: #22C55E (Green) - For completed items and positive feedback
- **Warning**: #F59E0B (Amber) - For alerts and reminders
- **Error**: #EF4444 (Red) - For destructive actions

### Neutral Colors
- **Background Light**: #FFFFFF (White)
- **Background Dark**: #151718 (Dark Gray)
- **Surface Light**: #F5F5F5 (Light Gray)
- **Surface Dark**: #1E2022 (Darker Gray)
- **Text Primary Light**: #11181C (Dark Text)
- **Text Primary Dark**: #ECEDEE (Light Text)
- **Text Secondary Light**: #687076 (Gray Text)
- **Text Secondary Dark**: #9BA1A6 (Light Gray Text)

### Category Colors (for visual distinction)
- **Health**: #EC4899 (Pink)
- **Finance**: #10B981 (Emerald)
- **Career**: #3B82F6 (Blue)
- **Personal**: #F59E0B (Amber)
- **Wellness**: #8B5CF6 (Violet)

## Navigation Structure

```
Tab Bar (5 main tabs):
├── Home (Dashboard)
├── Habits
├── Tasks
├── Goals
└── More (Menu)
    ├── Diary
    ├── Financial
    ├── Notes
    ├── Productivity
    ├── Life Tricks
    └── Settings
```

## Interaction Patterns

- **Pull-to-Refresh**: Available on list screens (Tasks, Habits, Goals)
- **Swipe to Delete**: Available on list items with undo option
- **Long-Press**: For context menus and quick actions
- **Haptic Feedback**: On button taps and successful actions
- **Bottom Sheet**: For adding new items and filters
- **Modal**: For detailed views and settings

## Accessibility Considerations

- Sufficient color contrast for all text
- Large touch targets (minimum 44pt)
- Clear labels and descriptions
- Support for VoiceOver (iOS) and TalkBack (Android)
- Keyboard navigation support
