import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, boolean, jsonb } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Users with gamification
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  email: text("email").notNull().unique(),
  password: text("password").notNull(),
  fullName: text("full_name").notNull(),
  bio: text("bio"),
  school: text("school"),
  grade: text("grade"),
  profilePhoto: text("profile_photo"),
  
  // Gamification
  xp: integer("xp").notNull().default(0),
  level: integer("level").notNull().default(1),
  currentStreak: integer("current_streak").notNull().default(0),
  longestStreak: integer("longest_streak").notNull().default(0),
  lastActivityDate: timestamp("last_activity_date"),
  
  // Arrays
  achievements: text("achievements").array().notNull().default(sql`ARRAY[]::text[]`),
  skills: text("skills").array().notNull().default(sql`ARRAY[]::text[]`),
  interests: text("interests").array().notNull().default(sql`ARRAY[]::text[]`),
  
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertUserSchema = createInsertSchema(users).omit({
  id: true,
  xp: true,
  level: true,
  currentStreak: true,
  longestStreak: true,
  achievements: true,
  createdAt: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

// Contests
export const contests = pgTable("contests", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description").notNull(),
  category: text("category").notNull(), // STEM, Arts, Sports, Coding, Debate, etc.
  eligibility: text("eligibility").notNull(),
  startDate: timestamp("start_date").notNull(),
  endDate: timestamp("end_date").notNull(),
  registrationDeadline: timestamp("registration_deadline").notNull(),
  isRegistrationOpen: boolean("is_registration_open").notNull().default(true),
  prizes: text("prizes").notNull(),
  ageGroup: text("age_group").notNull(), // e.g., "13-18", "College"
  organizerName: text("organizer_name").notNull(),
  registrationLink: text("registration_link"),
  imageUrl: text("image_url"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertContestSchema = createInsertSchema(contests).omit({
  id: true,
  createdAt: true,
});

export type InsertContest = z.infer<typeof insertContestSchema>;
export type Contest = typeof contests.$inferSelect;

// Scholarships
export const scholarships = pgTable("scholarships", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  description: text("description").notNull(),
  amount: text("amount").notNull(), // e.g., "$5,000 - $10,000"
  deadline: timestamp("deadline").notNull(),
  academicLevel: text("academic_level").notNull(), // School, College, Graduate
  country: text("country").notNull(),
  eligibility: text("eligibility").array().notNull().default(sql`ARRAY[]::text[]`),
  applicationLink: text("application_link").notNull(),
  provider: text("provider").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertScholarshipSchema = createInsertSchema(scholarships).omit({
  id: true,
  createdAt: true,
});

export type InsertScholarship = z.infer<typeof insertScholarshipSchema>;
export type Scholarship = typeof scholarships.$inferSelect;

// Mentors
export const mentors = pgTable("mentors", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  title: text("title").notNull(),
  bio: text("bio").notNull(),
  expertise: text("expertise").array().notNull().default(sql`ARRAY[]::text[]`),
  profilePhoto: text("profile_photo"),
  achievements: text("achievements").notNull(),
  studentsMentored: integer("students_mentored").notNull().default(0),
  rating: integer("rating").notNull().default(5), // out of 5
  availability: jsonb("availability").notNull(), // e.g., { "Monday": ["10:00", "14:00"], ... }
  verified: boolean("verified").notNull().default(false),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertMentorSchema = createInsertSchema(mentors).omit({
  id: true,
  createdAt: true,
});

export type InsertMentor = z.infer<typeof insertMentorSchema>;
export type Mentor = typeof mentors.$inferSelect;

// Learning Paths
export const learningPaths = pgTable("learning_paths", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  field: text("field").notNull(), // Coding, Music, Design, Robotics, etc.
  title: text("title").notNull(),
  description: text("description").notNull(),
  level: text("level").notNull(), // Beginner, Intermediate, Expert
  modules: jsonb("modules").notNull(), // Array of { title, description, resources: [{type, url}], xpReward }
  totalXP: integer("total_xp").notNull().default(0),
  imageUrl: text("image_url"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertLearningPathSchema = createInsertSchema(learningPaths).omit({
  id: true,
  createdAt: true,
});

export type InsertLearningPath = z.infer<typeof insertLearningPathSchema>;
export type LearningPath = typeof learningPaths.$inferSelect;

// User Progress on Learning Paths
export const userProgress = pgTable("user_progress", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  learningPathId: varchar("learning_path_id").notNull().references(() => learningPaths.id),
  completedModules: integer("completed_modules").array().notNull().default(sql`ARRAY[]::integer[]`), // indices
  xpEarned: integer("xp_earned").notNull().default(0),
  lastAccessedAt: timestamp("last_accessed_at").notNull().defaultNow(),
});

export const insertUserProgressSchema = createInsertSchema(userProgress).omit({
  id: true,
});

export type InsertUserProgress = z.infer<typeof insertUserProgressSchema>;
export type UserProgress = typeof userProgress.$inferSelect;

// Connections between users
export const connections = pgTable("connections", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  connectedUserId: varchar("connected_user_id").notNull().references(() => users.id),
  status: text("status").notNull().default("pending"), // pending, accepted
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertConnectionSchema = createInsertSchema(connections).omit({
  id: true,
  createdAt: true,
});

export type InsertConnection = z.infer<typeof insertConnectionSchema>;
export type Connection = typeof connections.$inferSelect;

// Messages
export const messages = pgTable("messages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  fromUserId: varchar("from_user_id").notNull().references(() => users.id),
  toUserId: varchar("to_user_id").notNull().references(() => users.id),
  content: text("content").notNull(),
  read: boolean("read").notNull().default(false),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertMessageSchema = createInsertSchema(messages).omit({
  id: true,
  read: true,
  createdAt: true,
});

export type InsertMessage = z.infer<typeof insertMessageSchema>;
export type Message = typeof messages.$inferSelect;

// Scholarship Bookmarks
export const scholarshipBookmarks = pgTable("scholarship_bookmarks", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id),
  scholarshipId: varchar("scholarship_id").notNull().references(() => scholarships.id),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertScholarshipBookmarkSchema = createInsertSchema(scholarshipBookmarks).omit({
  id: true,
  createdAt: true,
});

export type InsertScholarshipBookmark = z.infer<typeof insertScholarshipBookmarkSchema>;
export type ScholarshipBookmark = typeof scholarshipBookmarks.$inferSelect;

// Achievement definitions (available badges)
export const achievementDefinitions = [
  { id: "contest_champion", name: "Contest Champion", icon: "Trophy", description: "Won a contest" },
  { id: "top_learner", name: "Top Learner", icon: "BookOpen", description: "Completed 5 learning paths" },
  { id: "community_helper", name: "Community Helper", icon: "Users", description: "Made 10 connections" },
  { id: "streak_master", name: "Streak Master", icon: "Flame", description: "Maintained a 30-day streak" },
  { id: "xp_warrior", name: "XP Warrior", icon: "Zap", description: "Reached 10,000 XP" },
  { id: "mentor_seeker", name: "Mentor Seeker", icon: "GraduationCap", description: "Booked 3 mentorship sessions" },
] as const;

// Level system
export const levelSystem = [
  { level: 1, name: "Rookie", minXP: 0, maxXP: 100 },
  { level: 2, name: "Explorer", minXP: 100, maxXP: 300 },
  { level: 3, name: "Achiever", minXP: 300, maxXP: 600 },
  { level: 4, name: "Pro", minXP: 600, maxXP: 1000 },
  { level: 5, name: "Master", minXP: 1000, maxXP: 1500 },
  { level: 6, name: "Legend", minXP: 1500, maxXP: Infinity },
] as const;

// Helper function to get level from XP
export function getLevelFromXP(xp: number): { level: number; name: string; progress: number; nextLevelXP: number } {
  const currentLevel = levelSystem.findLast(l => xp >= l.minXP) || levelSystem[0];
  const nextLevel = levelSystem.find(l => l.level === currentLevel.level + 1);
  
  const progress = nextLevel 
    ? ((xp - currentLevel.minXP) / (nextLevel.minXP - currentLevel.minXP)) * 100
    : 100;
  
  return {
    level: currentLevel.level,
    name: currentLevel.name,
    progress: Math.min(progress, 100),
    nextLevelXP: nextLevel?.minXP || currentLevel.maxXP,
  };
}
