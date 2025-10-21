import {
  type User, type InsertUser,
  type Contest, type InsertContest,
  type Scholarship, type InsertScholarship,
  type Mentor, type InsertMentor,
  type LearningPath, type InsertLearningPath,
  type UserProgress, type InsertUserProgress,
  type Connection, type InsertConnection,
  type Message, type InsertMessage,
  type ScholarshipBookmark, type InsertScholarshipBookmark,
  getLevelFromXP,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  getAllUsers(): Promise<User[]>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, updates: Partial<User>): Promise<User | undefined>;
  updateUserXP(id: string, xpChange: number): Promise<User | undefined>;
  updateUserStreak(id: string): Promise<User | undefined>;
  
  // Contests
  getAllContests(): Promise<Contest[]>;
  getContest(id: string): Promise<Contest | undefined>;
  createContest(contest: InsertContest): Promise<Contest>;
  
  // Scholarships
  getAllScholarships(): Promise<Scholarship[]>;
  getScholarship(id: string): Promise<Scholarship | undefined>;
  createScholarship(scholarship: InsertScholarship): Promise<Scholarship>;
  
  // Scholarship Bookmarks
  getUserBookmarks(userId: string): Promise<ScholarshipBookmark[]>;
  createBookmark(bookmark: InsertScholarshipBookmark): Promise<ScholarshipBookmark>;
  deleteBookmark(userId: string, scholarshipId: string): Promise<boolean>;
  
  // Mentors
  getAllMentors(): Promise<Mentor[]>;
  getMentor(id: string): Promise<Mentor | undefined>;
  createMentor(mentor: InsertMentor): Promise<Mentor>;
  
  // Learning Paths
  getAllLearningPaths(): Promise<LearningPath[]>;
  getLearningPath(id: string): Promise<LearningPath | undefined>;
  createLearningPath(path: InsertLearningPath): Promise<LearningPath>;
  
  // User Progress
  getUserProgress(userId: string, learningPathId: string): Promise<UserProgress | undefined>;
  getUserAllProgress(userId: string): Promise<UserProgress[]>;
  createUserProgress(progress: InsertUserProgress): Promise<UserProgress>;
  updateUserProgress(id: string, updates: Partial<UserProgress>): Promise<UserProgress | undefined>;
  
  // Connections
  getUserConnections(userId: string): Promise<Connection[]>;
  createConnection(connection: InsertConnection): Promise<Connection>;
  updateConnection(id: string, status: string): Promise<Connection | undefined>;
  
  // Messages
  getUserMessages(userId: string): Promise<Message[]>;
  getConversation(userId1: string, userId2: string): Promise<Message[]>;
  createMessage(message: InsertMessage): Promise<Message>;
  markMessageAsRead(id: string): Promise<Message | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private contests: Map<string, Contest>;
  private scholarships: Map<string, Scholarship>;
  private scholarshipBookmarks: Map<string, ScholarshipBookmark>;
  private mentors: Map<string, Mentor>;
  private learningPaths: Map<string, LearningPath>;
  private userProgress: Map<string, UserProgress>;
  private connections: Map<string, Connection>;
  private messages: Map<string, Message>;

  constructor() {
    this.users = new Map();
    this.contests = new Map();
    this.scholarships = new Map();
    this.scholarshipBookmarks = new Map();
    this.mentors = new Map();
    this.learningPaths = new Map();
    this.userProgress = new Map();
    this.connections = new Map();
    this.messages = new Map();
    
    this.seedData();
  }

  // Users
  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async getAllUsers(): Promise<User[]> {
    return Array.from(this.users.values());
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = {
      ...insertUser,
      id,
      xp: 0,
      level: 1,
      currentStreak: 0,
      longestStreak: 0,
      lastActivityDate: null,
      achievements: [],
      skills: insertUser.skills || [],
      interests: insertUser.interests || [],
      createdAt: new Date(),
    };
    this.users.set(id, user);
    return user;
  }

  async updateUser(id: string, updates: Partial<User>): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;
    
    const updated = { ...user, ...updates };
    this.users.set(id, updated);
    return updated;
  }

  async updateUserXP(id: string, xpChange: number): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;
    
    const newXP = user.xp + xpChange;
    const { level } = getLevelFromXP(newXP);
    
    const updated = { ...user, xp: newXP, level };
    this.users.set(id, updated);
    return updated;
  }

  async updateUserStreak(id: string): Promise<User | undefined> {
    const user = this.users.get(id);
    if (!user) return undefined;
    
    const now = new Date();
    const lastActivity = user.lastActivityDate ? new Date(user.lastActivityDate) : null;
    
    let newStreak = user.currentStreak;
    if (lastActivity) {
      const daysSinceLastActivity = Math.floor((now.getTime() - lastActivity.getTime()) / (1000 * 60 * 60 * 24));
      
      if (daysSinceLastActivity === 1) {
        newStreak = user.currentStreak + 1;
      } else if (daysSinceLastActivity > 1) {
        newStreak = 1;
      }
    } else {
      newStreak = 1;
    }
    
    const updated = {
      ...user,
      currentStreak: newStreak,
      longestStreak: Math.max(user.longestStreak, newStreak),
      lastActivityDate: now,
    };
    this.users.set(id, updated);
    return updated;
  }

  // Contests
  async getAllContests(): Promise<Contest[]> {
    return Array.from(this.contests.values()).sort((a, b) => 
      new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
    );
  }

  async getContest(id: string): Promise<Contest | undefined> {
    return this.contests.get(id);
  }

  async createContest(insertContest: InsertContest): Promise<Contest> {
    const id = randomUUID();
    const contest: Contest = { ...insertContest, id, createdAt: new Date() };
    this.contests.set(id, contest);
    return contest;
  }

  // Scholarships
  async getAllScholarships(): Promise<Scholarship[]> {
    return Array.from(this.scholarships.values()).sort((a, b) => 
      new Date(a.deadline).getTime() - new Date(b.deadline).getTime()
    );
  }

  async getScholarship(id: string): Promise<Scholarship | undefined> {
    return this.scholarships.get(id);
  }

  async createScholarship(insertScholarship: InsertScholarship): Promise<Scholarship> {
    const id = randomUUID();
    const scholarship: Scholarship = { ...insertScholarship, id, createdAt: new Date() };
    this.scholarships.set(id, scholarship);
    return scholarship;
  }

  // Scholarship Bookmarks
  async getUserBookmarks(userId: string): Promise<ScholarshipBookmark[]> {
    return Array.from(this.scholarshipBookmarks.values()).filter(b => b.userId === userId);
  }

  async createBookmark(insertBookmark: InsertScholarshipBookmark): Promise<ScholarshipBookmark> {
    const id = randomUUID();
    const bookmark: ScholarshipBookmark = { ...insertBookmark, id, createdAt: new Date() };
    this.scholarshipBookmarks.set(id, bookmark);
    return bookmark;
  }

  async deleteBookmark(userId: string, scholarshipId: string): Promise<boolean> {
    const bookmark = Array.from(this.scholarshipBookmarks.values()).find(
      b => b.userId === userId && b.scholarshipId === scholarshipId
    );
    
    if (bookmark) {
      this.scholarshipBookmarks.delete(bookmark.id);
      return true;
    }
    return false;
  }

  // Mentors
  async getAllMentors(): Promise<Mentor[]> {
    return Array.from(this.mentors.values()).sort((a, b) => b.rating - a.rating);
  }

  async getMentor(id: string): Promise<Mentor | undefined> {
    return this.mentors.get(id);
  }

  async createMentor(insertMentor: InsertMentor): Promise<Mentor> {
    const id = randomUUID();
    const mentor: Mentor = { ...insertMentor, id, createdAt: new Date() };
    this.mentors.set(id, mentor);
    return mentor;
  }

  // Learning Paths
  async getAllLearningPaths(): Promise<LearningPath[]> {
    return Array.from(this.learningPaths.values());
  }

  async getLearningPath(id: string): Promise<LearningPath | undefined> {
    return this.learningPaths.get(id);
  }

  async createLearningPath(insertPath: InsertLearningPath): Promise<LearningPath> {
    const id = randomUUID();
    const path: LearningPath = { ...insertPath, id, createdAt: new Date() };
    this.learningPaths.set(id, path);
    return path;
  }

  // User Progress
  async getUserProgress(userId: string, learningPathId: string): Promise<UserProgress | undefined> {
    return Array.from(this.userProgress.values()).find(
      p => p.userId === userId && p.learningPathId === learningPathId
    );
  }

  async getUserAllProgress(userId: string): Promise<UserProgress[]> {
    return Array.from(this.userProgress.values()).filter(p => p.userId === userId);
  }

  async createUserProgress(insertProgress: InsertUserProgress): Promise<UserProgress> {
    const id = randomUUID();
    const progress: UserProgress = { ...insertProgress, id, lastAccessedAt: new Date() };
    this.userProgress.set(id, progress);
    return progress;
  }

  async updateUserProgress(id: string, updates: Partial<UserProgress>): Promise<UserProgress | undefined> {
    const progress = this.userProgress.get(id);
    if (!progress) return undefined;
    
    const updated = { ...progress, ...updates, lastAccessedAt: new Date() };
    this.userProgress.set(id, updated);
    return updated;
  }

  // Connections
  async getUserConnections(userId: string): Promise<Connection[]> {
    return Array.from(this.connections.values()).filter(
      c => c.userId === userId || c.connectedUserId === userId
    );
  }

  async createConnection(insertConnection: InsertConnection): Promise<Connection> {
    const id = randomUUID();
    const connection: Connection = { ...insertConnection, id, createdAt: new Date() };
    this.connections.set(id, connection);
    return connection;
  }

  async updateConnection(id: string, status: string): Promise<Connection | undefined> {
    const connection = this.connections.get(id);
    if (!connection) return undefined;
    
    const updated = { ...connection, status };
    this.connections.set(id, updated);
    return updated;
  }

  // Messages
  async getUserMessages(userId: string): Promise<Message[]> {
    return Array.from(this.messages.values())
      .filter(m => m.fromUserId === userId || m.toUserId === userId)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  async getConversation(userId1: string, userId2: string): Promise<Message[]> {
    return Array.from(this.messages.values())
      .filter(m => 
        (m.fromUserId === userId1 && m.toUserId === userId2) ||
        (m.fromUserId === userId2 && m.toUserId === userId1)
      )
      .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
  }

  async createMessage(insertMessage: InsertMessage): Promise<Message> {
    const id = randomUUID();
    const message: Message = { ...insertMessage, id, read: false, createdAt: new Date() };
    this.messages.set(id, message);
    return message;
  }

  async markMessageAsRead(id: string): Promise<Message | undefined> {
    const message = this.messages.get(id);
    if (!message) return undefined;
    
    const updated = { ...message, read: true };
    this.messages.set(id, updated);
    return updated;
  }

  // Seed data
  private seedData() {
    // Seed demo users
    const demoUsers = [
      {
        username: "sarah_johnson",
        email: "sarah@example.com",
        password: "demo",
        fullName: "Sarah Johnson",
        bio: "Passionate about coding and robotics. Love participating in hackathons!",
        school: "Lincoln High School",
        grade: "Grade 11",
        profilePhoto: "",
        skills: ["JavaScript", "Python", "React", "Robotics"],
        interests: ["Coding", "Robotics", "STEM"],
        xp: 850,
        level: 3,
        currentStreak: 15,
        longestStreak: 28,
        achievements: ["contest_champion", "top_learner"],
        lastActivityDate: new Date(),
        createdAt: new Date(),
      },
      {
        username: "mike_chen",
        email: "mike@example.com",
        password: "demo",
        fullName: "Mike Chen",
        bio: "Music enthusiast and aspiring composer. Also love math competitions!",
        school: "Washington Academy",
        grade: "Grade 10",
        profilePhoto: "",
        skills: ["Music Theory", "Piano", "Mathematics", "Composition"],
        interests: ["Music", "Math", "Arts"],
        xp: 620,
        level: 2,
        currentStreak: 8,
        longestStreak: 15,
        achievements: ["community_helper"],
        lastActivityDate: new Date(),
        createdAt: new Date(),
      },
      {
        username: "emma_williams",
        email: "emma@example.com",
        password: "demo",
        fullName: "Emma Williams",
        bio: "Debate champion and public speaking coach. Helping students find their voice!",
        school: "Jefferson High",
        grade: "Grade 12",
        profilePhoto: "",
        skills: ["Public Speaking", "Debate", "Writing", "Leadership"],
        interests: ["Debate", "Public Speaking", "Writing"],
        xp: 1250,
        level: 4,
        currentStreak: 22,
        longestStreak: 35,
        achievements: ["contest_champion", "community_helper", "streak_master"],
        lastActivityDate: new Date(),
        createdAt: new Date(),
      },
    ];

    demoUsers.forEach(user => {
      const id = randomUUID();
      this.users.set(id, { ...user, id } as User);
    });

    // Seed contests
    const contests: InsertContest[] = [
      {
        title: "International Science Olympiad 2025",
        description: "Test your knowledge in Physics, Chemistry, and Biology against students worldwide",
        category: "STEM",
        eligibility: "Students aged 15-18",
        startDate: new Date("2025-03-15"),
        endDate: new Date("2025-03-17"),
        registrationDeadline: new Date("2025-02-28"),
        isRegistrationOpen: true,
        prizes: "Gold Medal + $5,000 Scholarship",
        ageGroup: "13-18",
        organizerName: "International Science Foundation",
        registrationLink: "https://example.com",
        imageUrl: "",
      },
      {
        title: "National Coding Challenge",
        description: "Solve algorithmic problems and compete for exciting prizes",
        category: "Coding",
        eligibility: "High school students",
        startDate: new Date("2025-02-20"),
        endDate: new Date("2025-02-22"),
        registrationDeadline: new Date("2025-02-15"),
        isRegistrationOpen: true,
        prizes: "Laptops + Internship Opportunities",
        ageGroup: "13-18",
        organizerName: "CodeNation",
        registrationLink: "https://example.com",
        imageUrl: "",
      },
      {
        title: "Youth Art Competition",
        description: "Showcase your artistic talent in digital and traditional mediums",
        category: "Arts",
        eligibility: "Students under 19",
        startDate: new Date("2025-04-01"),
        endDate: new Date("2025-04-30"),
        registrationDeadline: new Date("2025-03-25"),
        isRegistrationOpen: true,
        prizes: "$3,000 + Gallery Exhibition",
        ageGroup: "13-18",
        organizerName: "National Arts Council",
        registrationLink: "https://example.com",
        imageUrl: "",
      },
      {
        title: "Debate Championship 2025",
        description: "Sharpen your argumentation skills in this prestigious tournament",
        category: "Debate",
        eligibility: "Middle and High School teams",
        startDate: new Date("2025-05-10"),
        endDate: new Date("2025-05-12"),
        registrationDeadline: new Date("2025-04-30"),
        isRegistrationOpen: true,
        prizes: "Trophy + $2,500 Team Prize",
        ageGroup: "13-18",
        organizerName: "National Debate League",
        registrationLink: "https://example.com",
        imageUrl: "",
      },
    ];

    contests.forEach(contest => {
      const id = randomUUID();
      this.contests.set(id, { ...contest, id, createdAt: new Date() });
    });

    // Seed scholarships
    const scholarships: InsertScholarship[] = [
      {
        title: "STEM Excellence Scholarship",
        description: "For outstanding students pursuing careers in Science, Technology, Engineering, or Mathematics",
        amount: "$5,000 - $10,000",
        deadline: new Date("2025-06-30"),
        academicLevel: "College",
        country: "United States",
        eligibility: ["GPA 3.5+", "STEM major", "US Citizen or Permanent Resident"],
        applicationLink: "https://example.com",
        provider: "National STEM Foundation",
      },
      {
        title: "Future Leaders Scholarship",
        description: "Supporting students with demonstrated leadership potential",
        amount: "$7,500",
        deadline: new Date("2025-05-15"),
        academicLevel: "School",
        country: "Global",
        eligibility: ["Leadership experience", "Community service", "Strong academics"],
        applicationLink: "https://example.com",
        provider: "Global Education Fund",
      },
      {
        title: "Arts & Creativity Grant",
        description: "For students pursuing artistic and creative fields",
        amount: "$3,000 - $6,000",
        deadline: new Date("2025-07-31"),
        academicLevel: "College",
        country: "United States",
        eligibility: ["Portfolio submission", "Arts-related major", "Financial need"],
        applicationLink: "https://example.com",
        provider: "Arts Education Alliance",
      },
    ];

    scholarships.forEach(scholarship => {
      const id = randomUUID();
      this.scholarships.set(id, { ...scholarship, id, createdAt: new Date() });
    });

    // Seed mentors
    const mentors: InsertMentor[] = [
      {
        name: "Dr. James Patterson",
        title: "Senior Software Engineer at Google",
        bio: "15+ years of experience in software development. Passionate about mentoring the next generation of engineers.",
        expertise: ["Software Engineering", "System Design", "Career Guidance", "Interview Prep"],
        profilePhoto: "",
        achievements: "Led teams at Google, Microsoft, and Amazon. Published author on software architecture.",
        studentsMentored: 127,
        rating: 5,
        availability: { "Monday": ["10:00", "14:00"], "Wednesday": ["15:00", "18:00"], "Friday": ["10:00", "12:00"] },
        verified: true,
      },
      {
        name: "Prof. Maria Rodriguez",
        title: "Mathematics Professor & Olympiad Coach",
        bio: "Former IMO gold medalist, now helping students excel in math competitions worldwide.",
        expertise: ["Mathematics", "Olympiad Preparation", "Problem Solving", "Academic Planning"],
        profilePhoto: "",
        achievements: "IMO Gold Medal 2005, Ph.D. in Mathematics, coached 50+ IMO participants.",
        studentsMentored: 89,
        rating: 5,
        availability: { "Tuesday": ["16:00", "19:00"], "Thursday": ["16:00", "19:00"], "Saturday": ["10:00", "14:00"] },
        verified: true,
      },
      {
        name: "Alex Kim",
        title: "UX Designer at Airbnb",
        bio: "Award-winning designer focused on creating delightful user experiences.",
        expertise: ["UX Design", "UI Design", "Product Design", "Design Thinking"],
        profilePhoto: "",
        achievements: "Design awards from Dribbble and Awwwards. Featured in Design Monthly.",
        studentsMentored: 45,
        rating: 5,
        availability: { "Monday": ["18:00", "20:00"], "Wednesday": ["18:00", "20:00"] },
        verified: true,
      },
    ];

    mentors.forEach(mentor => {
      const id = randomUUID();
      this.mentors.set(id, { ...mentor, id, createdAt: new Date() });
    });

    // Seed learning paths
    const learningPaths: InsertLearningPath[] = [
      {
        field: "Coding",
        title: "Web Development Fundamentals",
        description: "Learn the essentials of modern web development from HTML/CSS to React",
        level: "Beginner",
        modules: [
          { title: "HTML & CSS Basics", description: "Build your first webpage", resources: [{ type: "video", url: "https://youtube.com" }], xpReward: 50 },
          { title: "JavaScript Essentials", description: "Add interactivity to your sites", resources: [{ type: "video", url: "https://youtube.com" }], xpReward: 75 },
          { title: "React Introduction", description: "Build modern web apps", resources: [{ type: "video", url: "https://youtube.com" }], xpReward: 100 },
        ],
        totalXP: 225,
        imageUrl: "",
      },
      {
        field: "Music",
        title: "Music Theory for Beginners",
        description: "Understand the fundamentals of music theory and composition",
        level: "Beginner",
        modules: [
          { title: "Notes and Scales", description: "Learn the musical alphabet", resources: [{ type: "video", url: "https://youtube.com" }], xpReward: 40 },
          { title: "Rhythm and Time Signatures", description: "Master timing in music", resources: [{ type: "video", url: "https://youtube.com" }], xpReward: 50 },
          { title: "Chord Progressions", description: "Create harmonic structures", resources: [{ type: "video", url: "https://youtube.com" }], xpReward: 60 },
        ],
        totalXP: 150,
        imageUrl: "",
      },
      {
        field: "Robotics",
        title: "Introduction to Robotics",
        description: "Build and program your first robot",
        level: "Intermediate",
        modules: [
          { title: "Robot Components", description: "Understanding sensors and actuators", resources: [{ type: "video", url: "https://youtube.com" }], xpReward: 70 },
          { title: "Basic Programming", description: "Control your robot with code", resources: [{ type: "video", url: "https://youtube.com" }], xpReward: 80 },
          { title: "Autonomous Navigation", description: "Make your robot think", resources: [{ type: "video", url: "https://youtube.com" }], xpReward: 100 },
        ],
        totalXP: 250,
        imageUrl: "",
      },
    ];

    learningPaths.forEach(path => {
      const id = randomUUID();
      this.learningPaths.set(id, { ...path, id, createdAt: new Date() });
    });
  }
}

export const storage = new MemStorage();
