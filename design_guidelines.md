# SkillSphere Design Guidelines

## Design Approach

**Reference-Based Strategy**: Drawing inspiration from Duolingo's playful gamification mechanics combined with LinkedIn's professional networking interface, creating a hybrid that feels youthful yet credible for students building their portfolios.

**Key Design Principles**:
- Gamification-first: Every interaction should feel rewarding and progressive
- Youth-forward professionalism: Clean and credible, not childish
- Achievement-oriented: Visual feedback celebrates student accomplishments
- Mobile-native: Prioritize thumb-friendly touch targets and bottom navigation

---

## Core Design Elements

### A. Color Palette

**Primary Colors**:
- Brand Purple: `258 85% 58%` - Main brand color for CTAs, active states, and primary UI elements
- Deep Purple: `258 75% 48%` - Darker variant for hover states and depth
- Soft Lavender: `258 50% 95%` - Light backgrounds and subtle surfaces

**Accent & Gamification Colors**:
- Success Green: `142 76% 46%` - Completed tasks, achievements unlocked
- Streak Orange: `25 95% 58%` - Fire emoji companion, daily streaks, hot contests
- XP Gold: `45 93% 58%` - Experience points, level-ups, premium badges
- Info Blue: `212 92% 54%` - Notifications, new opportunities, mentorship

**Neutral Scale (Dark Mode)**:
- Background: `258 15% 8%` - Main app background
- Surface: `258 12% 12%` - Cards, modals, elevated content
- Border: `258 10% 20%` - Dividers, input borders
- Text Primary: `0 0% 98%` - Headings, important text
- Text Secondary: `258 5% 65%` - Descriptions, metadata

**Gradient Applications**:
- Hero backgrounds: Purple to deep purple diagonal gradients
- Achievement cards: Gold to orange radial glow
- Level progression bars: Purple to blue horizontal fade

### B. Typography

**Font Families**:
- **Primary**: Inter (via Google Fonts) - UI, body text, data displays
- **Display**: Space Grotesk (via Google Fonts) - Headings, achievement titles, gamification callouts

**Type Scale**:
- Hero/Display: 3xl to 5xl, font-bold, Space Grotesk
- Page Headings: 2xl to 3xl, font-semibold, Space Grotesk
- Section Titles: xl, font-semibold, Inter
- Body Text: base, font-normal, Inter
- Metadata/Labels: sm, font-medium, Inter
- Micro-copy: xs, font-normal, Inter

### C. Layout System

**Spacing Primitives**: Use Tailwind units of 2, 4, 6, 8, 12, 16, and 20 for consistent rhythm
- Component padding: `p-4` to `p-6`
- Section spacing: `py-12` to `py-20`
- Card gaps: `gap-4` to `gap-6`
- Icon-text spacing: `gap-2` to `gap-3`

**Grid System**:
- Contest cards: `grid-cols-1 md:grid-cols-2 lg:grid-cols-3`
- Learning roadmap: Single column with nested progress steps
- Profile portfolios: `grid-cols-2 md:grid-cols-3` for achievements grid
- Mentor listings: `grid-cols-1 lg:grid-cols-2`

**Mobile Navigation**: Bottom tab bar with 5 icons (Home, Contests, Learn, Network, Profile) - each with active state indicator

### D. Component Library

**Contest Cards**:
- Rounded corners (`rounded-xl`), subtle shadow
- Category badge in top-left corner (color-coded by field)
- Registration status indicator (Green dot: Open, Gray: Closed)
- Date displayed with calendar icon
- Gradient overlay on card background for visual interest
- "Register Now" button in brand purple

**Student Profile Cards**:
- Circular profile photo with XP level ring around it
- Streak fire emoji with count (top-right badge)
- Achievement badges displayed as icon grid below bio
- "Connect" button (outline) + "Message" button (filled)
- GitHub-style activity heatmap showing learning consistency

**Progress Components**:
- XP Progress Bar: Gradient fill showing current level progress with target XP displayed
- Learning Roadmap: Vertical timeline with checkmarks for completed stages, locked states for future modules
- Streak Counter: Large fire emoji with day count, pulsing animation on active streak

**Gamification Elements**:
- Level Badge: Circular badge with current level ("Rookie", "Explorer", etc.) and decorative border
- Achievement Unlocked Modal: Full-screen celebration with confetti effect (static CSS), badge display, and XP reward
- Leaderboard Row: Rank number, profile photo, username, XP total, medal icons for top 3

**Scholarship Cards**:
- Deadline countdown badge (urgent: orange, upcoming: blue)
- Bookmark heart icon (top-right)
- Eligibility criteria as tag pills
- Amount displayed prominently in gold color
- "Learn More" link vs. full button for less visual weight

**Mentor Profiles**:
- Verified badge next to mentor name
- Expertise tags as colored pills
- Session availability calendar with time slot selection
- "Book Session" CTA in brand purple
- Trust indicator: "Mentored X students" with star rating

### E. Interaction Patterns

**Micro-interactions**:
- Button press: Scale down to 0.95 on active
- Card hover: Subtle lift with increased shadow
- Checkbox/Toggle: Smooth color transition
- XP gain: Number count-up animation
- Badge unlock: Scale from 0 to 1 with slight bounce

**Navigation**:
- Bottom mobile nav with haptic-style color fill on active tab
- Page transitions: Slide from right (forward), slide from left (back)
- Modal entries: Fade in with scale from 0.95

**Loading States**:
- Skeleton screens matching card layouts (no spinners)
- Shimmer effect on loading cards
- Progress indicators for long operations (roadmap loads)

---

## Images

**Hero Section** (Home/Landing):
- Full-width hero with illustration of diverse students collaborating with floating UI elements (contests, badges, connections) around them
- Gradient overlay from bottom to ensure text readability
- Position: Background of hero container, object-fit: cover

**Contest Categories**:
- Icon-based illustrations for each category (STEM: atom icon, Arts: palette, Sports: trophy, etc.)
- Use vibrant, flat illustration style matching brand colors

**Placeholder Imagery**:
- Profile photos: Use generated initials with gradient backgrounds until user uploads
- Achievement badges: Custom SVG icons with metallic gradient effects
- Empty states: Friendly illustrations encouraging action (e.g., "No contests yet - check back soon!")

---

## Responsive Behavior

**Mobile (< 768px)**:
- Single column layouts everywhere
- Bottom navigation bar (60px height)
- Contest cards stack vertically
- Profile sections collapse accordion-style
- Reduce padding to `p-4` for tighter spacing

**Tablet (768px - 1024px)**:
- Two-column contest grid
- Side navigation appears as drawer
- Mentor profiles: 2-column layout

**Desktop (> 1024px)**:
- Three-column contest grid
- Persistent left sidebar navigation
- Right sidebar for "Trending" or "Suggested Connections"
- Max-width containers (`max-w-7xl`) to prevent excessive stretching

---

## Key Screens Structure

**Contest Hub**: Filter bar (sticky) → Grid of contest cards → Infinite scroll with skeleton loaders

**Student Network**: Search bar → Featured students carousel → Grid of profile cards → "Load More" pagination

**Learning Page**: Category tabs → Roadmap visualization → Video embed cards → Progress tracker sidebar

**Profile Page**: Cover banner with XP level → Profile info → Achievement badges grid → Portfolio gallery → Activity graph

**Mentorship**: Filter by expertise → Mentor card grid → Booking modal with calendar picker