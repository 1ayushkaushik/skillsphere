# SkillSphere - Gamified Learning & Networking Platform

## Overview
SkillSphere is a comprehensive gamified platform designed for students to discover contests, connect with peers, access curated learning roadmaps, find scholarships, and get mentorship. The platform combines social networking features with educational resources and gamification mechanics to create an engaging student experience.

## Features

### 1. Contest Hub
- Browse contests across categories: STEM, Arts, Sports, Coding, Debate
- Filter by category, age group, and registration status
- View contest details including dates, prizes, eligibility
- Register for contests directly through external links
- Real-time status indicators (Open/Closed)

### 2. Student Network
- Discover and connect with fellow students
- View detailed student profiles with achievements
- See XP levels, streaks, skills, and interests
- Send connection requests and messages
- GitHub/LeetCode-style activity tracking

### 3. Gamification System
- **XP (Experience Points)**: Earn points for activities and learning
- **Level System**: Progress through levels (Rookie → Explorer → Achiever → Pro → Master → Legend)
- **Daily Streaks**: Track consecutive days of activity
- **Achievement Badges**: Unlock badges for milestones
- **Leaderboard**: View top students by XP

### 4. Learning Paths
- Curated roadmaps organized by field (Coding, Music, Design, Robotics, etc.)
- Video-based modules with resources
- Progress tracking and XP rewards
- Three difficulty levels: Beginner, Intermediate, Expert

### 5. Scholarships Section
- Search scholarships by academic level, country, and deadline
- Filter by eligibility criteria
- Bookmark scholarships for later
- Deadline countdown indicators
- Detailed application information

### 6. Mentorship
- Connect with verified mentors and industry experts
- Browse by expertise areas
- View mentor ratings and student count
- Book mentorship sessions
- See mentor availability schedules

### 7. Real-time Messaging
- WebSocket-powered chat system
- Send and receive messages in real-time
- View conversation history
- Message read status tracking

## Technical Stack

### Frontend
- **Framework**: React with TypeScript
- **Routing**: Wouter
- **State Management**: TanStack Query (React Query v5)
- **UI Components**: Shadcn UI + Radix UI
- **Styling**: Tailwind CSS with custom design tokens
- **Icons**: Lucide React
- **Fonts**: Inter (UI), Space Grotesk (Display)

### Backend
- **Runtime**: Node.js with Express
- **Storage**: In-memory storage (MemStorage) with seeded demo data
- **Real-time**: WebSocket (ws library) for messaging
- **Validation**: Zod schemas
- **Type Safety**: Shared TypeScript types between frontend and backend

### Design System
- **Primary Color**: Purple (`hsl(258 85% 58%)`)
- **Gamification Colors**:
  - Success Green: `hsl(142 76% 46%)`
  - Streak Orange: `hsl(25 95% 58%)`
  - XP Gold: `hsl(45 93% 58%)`
  - Info Blue: `hsl(212 92% 54%)`
- **Dark Mode**: Fully supported with automatic theme switching
- **Mobile-First**: Responsive design with mobile bottom navigation

## Project Structure

```
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   ├── contests/        # Contest-related components
│   │   │   ├── gamification/    # XP, levels, streaks, badges
│   │   │   ├── layout/          # Sidebar, nav, theme toggle
│   │   │   ├── learning/        # Learning path components
│   │   │   ├── leaderboard/     # Leaderboard row component
│   │   │   ├── mentors/         # Mentor card components
│   │   │   ├── network/         # Student profile cards
│   │   │   ├── scholarships/    # Scholarship cards
│   │   │   └── ui/              # Base UI components (shadcn)
│   │   ├── pages/               # Page components
│   │   │   ├── Home.tsx
│   │   │   ├── Contests.tsx
│   │   │   ├── Learning.tsx
│   │   │   ├── Network.tsx
│   │   │   ├── Scholarships.tsx
│   │   │   ├── Mentorship.tsx
│   │   │   ├── Messages.tsx
│   │   │   └── Profile.tsx
│   │   ├── App.tsx              # Main app with routing
│   │   └── index.css            # Global styles
│   └── index.html
├── server/
│   ├── routes.ts                # API routes + WebSocket
│   └── storage.ts               # In-memory storage with seeding
├── shared/
│   └── schema.ts                # Shared types and schemas
└── design_guidelines.md         # Comprehensive design spec
```

## API Endpoints

### Users
- `GET /api/users` - List all users
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create user
- `PATCH /api/users/:id/xp` - Update user XP
- `PATCH /api/users/:id/streak` - Update user streak

### Contests
- `GET /api/contests` - List all contests
- `GET /api/contests/:id` - Get contest by ID
- `POST /api/contests` - Create contest

### Scholarships
- `GET /api/scholarships` - List all scholarships
- `GET /api/scholarships/:id` - Get scholarship by ID
- `POST /api/scholarships` - Create scholarship

### Scholarship Bookmarks
- `GET /api/bookmarks/:userId` - Get user bookmarks
- `POST /api/bookmarks` - Create bookmark
- `DELETE /api/bookmarks` - Delete bookmark

### Mentors
- `GET /api/mentors` - List all mentors
- `GET /api/mentors/:id` - Get mentor by ID
- `POST /api/mentors` - Create mentor

### Learning Paths
- `GET /api/learning-paths` - List all learning paths
- `GET /api/learning-paths/:id` - Get learning path by ID
- `POST /api/learning-paths` - Create learning path

### Progress
- `GET /api/progress/:userId` - Get all user progress
- `GET /api/progress/:userId/:learningPathId` - Get specific progress

### Connections
- `GET /api/connections/:userId` - Get user connections
- `POST /api/connections` - Create connection
- `PATCH /api/connections/:id` - Update connection status

### Messages
- `GET /api/messages/:userId` - Get user messages
- `GET /api/messages/:userId1/:userId2` - Get conversation
- `POST /api/messages` - Send message
- `PATCH /api/messages/:id/read` - Mark as read

### Leaderboard
- `GET /api/leaderboard` - Get top 50 users by XP

### WebSocket
- Path: `/ws`
- Events: `send_message`, `new_message`

## Development

### Running the Application
```bash
npm run dev
```

The application runs on port 5000 with:
- Frontend: Vite development server
- Backend: Express server
- WebSocket: Real-time messaging

### Seeded Demo Data
The application comes with pre-seeded data:
- 3 demo students with varying XP levels and achievements
- 4 contests across different categories
- 3 scholarships with different eligibility
- 3 verified mentors with expertise areas
- 3 learning paths in Coding, Music, and Robotics

## Gamification Mechanics

### XP System
- Earn XP through learning modules, contests, connections
- Level progression tied to XP thresholds
- Visual progress bars show advancement

### Level System
| Level | Name | Min XP | Max XP |
|-------|------|--------|--------|
| 1 | Rookie | 0 | 100 |
| 2 | Explorer | 100 | 300 |
| 3 | Achiever | 300 | 600 |
| 4 | Pro | 600 | 1,000 |
| 5 | Master | 1,000 | 1,500 |
| 6 | Legend | 1,500+ | ∞ |

### Achievement Badges
- Contest Champion: Win a contest
- Top Learner: Complete 5 learning paths
- Community Helper: Make 10 connections
- Streak Master: 30-day streak
- XP Warrior: Reach 10,000 XP
- Mentor Seeker: Book 3 mentorship sessions

### Streak Tracking
- Automatically calculated based on daily activity
- Resets if a day is missed (>24 hours gap)
- Longest streak tracked for bragging rights

## User Experience

### Mobile Responsiveness
- Bottom tab navigation on mobile (<768px)
- Sidebar navigation on desktop (>768px)
- Touch-friendly tap targets (minimum 44x44px)
- Optimized layouts for all screen sizes

### Loading States
- Skeleton loaders match content layout
- Smooth transitions between states
- No layout shift during loading

### Empty States
- Friendly illustrations and helpful messaging
- Clear calls-to-action
- Encouraging tone for engagement

### Error Handling
- User-friendly error messages
- Graceful fallbacks for missing data
- Network error recovery

## Recent Changes
- 2025-10-21: Initial development - Complete MVP implementation with all core features

## Future Enhancements
- Push notifications for new contests
- AI-powered contest and learning path recommendations
- Lottie animations for achievement unlocks
- Advanced mentor booking with calendar integration
- Contest registration API integrations
- Portfolio uploads for student profiles
- Activity heatmap visualization
