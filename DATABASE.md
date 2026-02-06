# Life Manager App - Database Schema

## Overview

This document describes the complete database schema for the Life Manager App. The app manages multiple aspects of user life including habits, tasks, goals, finances, diary entries, notes, and memories.

## Database Tables

### 1. Users Table
Stores user account information.

```sql
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  openId VARCHAR(64) UNIQUE NOT NULL,
  name TEXT,
  email VARCHAR(320) UNIQUE,
  password VARCHAR(255),
  loginMethod VARCHAR(50) DEFAULT 'oauth' NOT NULL,
  role ENUM('user', 'admin') DEFAULT 'user' NOT NULL,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

### 2. Habits Table
Stores user habits to track.

```sql
CREATE TABLE habits (
  id INT AUTO_INCREMENT PRIMARY KEY,
  userId INT NOT NULL,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  frequency ENUM('daily', 'weekly', 'monthly') DEFAULT 'daily' NOT NULL,
  color VARCHAR(7) DEFAULT '#000000' NOT NULL,
  icon VARCHAR(50),
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE
);
```

### 3. Habit Logs Table
Tracks daily/weekly completion of habits.

```sql
CREATE TABLE habitLogs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  habitId INT NOT NULL,
  userId INT NOT NULL,
  date VARCHAR(10) NOT NULL,
  completed BOOLEAN DEFAULT FALSE NOT NULL,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (habitId) REFERENCES habits(id) ON DELETE CASCADE,
  FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE,
  UNIQUE KEY unique_habit_date (habitId, date)
);
```

### 4. Tasks Table
Stores user tasks and to-do items.

```sql
CREATE TABLE tasks (
  id INT AUTO_INCREMENT PRIMARY KEY,
  userId INT NOT NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  completed BOOLEAN DEFAULT FALSE NOT NULL,
  priority ENUM('low', 'medium', 'high') DEFAULT 'medium' NOT NULL,
  dueDate VARCHAR(10),
  category VARCHAR(50),
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE
);
```

### 5. Goals Table
Stores long-term goals with progress tracking.

```sql
CREATE TABLE goals (
  id INT AUTO_INCREMENT PRIMARY KEY,
  userId INT NOT NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  targetDate VARCHAR(10) NOT NULL,
  progress INT DEFAULT 0 NOT NULL,
  status ENUM('active', 'completed', 'abandoned') DEFAULT 'active' NOT NULL,
  category VARCHAR(50),
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE
);
```

### 6. Diary Entries Table
Stores daily diary entries with mood tracking.

```sql
CREATE TABLE diaryEntries (
  id INT AUTO_INCREMENT PRIMARY KEY,
  userId INT NOT NULL,
  date VARCHAR(10) NOT NULL,
  mood VARCHAR(20) NOT NULL,
  content TEXT NOT NULL,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE,
  UNIQUE KEY unique_user_date (userId, date)
);
```

### 7. Notes Table
Stores user notes with tagging and pinning.

```sql
CREATE TABLE notes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  userId INT NOT NULL,
  title VARCHAR(255) NOT NULL,
  content TEXT NOT NULL,
  category VARCHAR(50),
  isPinned BOOLEAN DEFAULT FALSE NOT NULL,
  tags TEXT,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE
);
```

### 8. Transactions Table
Stores financial transactions (income/expense).

```sql
CREATE TABLE transactions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  userId INT NOT NULL,
  type ENUM('income', 'expense') NOT NULL,
  amount DECIMAL(10, 2) NOT NULL,
  category VARCHAR(50) NOT NULL,
  description TEXT,
  date VARCHAR(10) NOT NULL,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE
);
```

### 9. Budgets Table
Stores monthly budget limits per category.

```sql
CREATE TABLE budgets (
  id INT AUTO_INCREMENT PRIMARY KEY,
  userId INT NOT NULL,
  category VARCHAR(50) NOT NULL,
  limit DECIMAL(10, 2) NOT NULL,
  month VARCHAR(7) NOT NULL,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE,
  UNIQUE KEY unique_user_category_month (userId, category, month)
);
```

### 10. Pomodoro Sessions Table
Stores Pomodoro work sessions.

```sql
CREATE TABLE pomodoroSessions (
  id INT AUTO_INCREMENT PRIMARY KEY,
  userId INT NOT NULL,
  duration INT NOT NULL,
  completed BOOLEAN DEFAULT FALSE NOT NULL,
  date VARCHAR(10) NOT NULL,
  startTime TIMESTAMP,
  endTime TIMESTAMP,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE
);
```

### 11. Memories Table
Stores memorable items (films, music, books, etc).

```sql
CREATE TABLE memories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  userId INT NOT NULL,
  title VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  type ENUM('filme', 'música', 'livro', 'série', 'jogo', 'lugar', 'pessoa', 'momento', 'outro') NOT NULL,
  rating INT DEFAULT 5 NOT NULL,
  date VARCHAR(10) NOT NULL,
  tags TEXT,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE
);
```

## Relationships

- **Users** → **Habits** (1:N)
- **Users** → **Tasks** (1:N)
- **Users** → **Goals** (1:N)
- **Users** → **Diary Entries** (1:N)
- **Users** → **Notes** (1:N)
- **Users** → **Transactions** (1:N)
- **Users** → **Budgets** (1:N)
- **Users** → **Pomodoro Sessions** (1:N)
- **Users** → **Memories** (1:N)
- **Habits** → **Habit Logs** (1:N)

## Indexes

For optimal query performance, create indexes on:

```sql
CREATE INDEX idx_habits_userId ON habits(userId);
CREATE INDEX idx_habitLogs_habitId ON habitLogs(habitId);
CREATE INDEX idx_habitLogs_date ON habitLogs(date);
CREATE INDEX idx_tasks_userId ON tasks(userId);
CREATE INDEX idx_goals_userId ON goals(userId);
CREATE INDEX idx_diaryEntries_userId ON diaryEntries(userId);
CREATE INDEX idx_diaryEntries_date ON diaryEntries(date);
CREATE INDEX idx_notes_userId ON notes(userId);
CREATE INDEX idx_transactions_userId ON transactions(userId);
CREATE INDEX idx_transactions_date ON transactions(date);
CREATE INDEX idx_budgets_userId ON budgets(userId);
CREATE INDEX idx_pomodoroSessions_userId ON pomodoroSessions(userId);
CREATE INDEX idx_memories_userId ON memories(userId);
```

## Data Types

- **Dates**: Stored as `VARCHAR(10)` in format `YYYY-MM-DD` for simplicity
- **Timestamps**: Use `TIMESTAMP` for automatic tracking
- **Money**: Use `DECIMAL(10, 2)` for financial values
- **Enums**: Use MySQL ENUM for predefined values

## Backup & Migration

- Regular backups recommended daily
- Use Drizzle migrations for schema changes
- Test all migrations in development before production

---

**Developer**: Matheus P. F. Santana
**Last Updated**: 2026-02-06
