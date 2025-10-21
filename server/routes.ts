import type { Express } from "express";
import { createServer, type Server } from "http";
import { WebSocketServer, WebSocket } from "ws";
import { storage } from "./storage";
import { 
  insertUserSchema, 
  insertContestSchema,
  insertScholarshipSchema,
  insertMentorSchema,
  insertLearningPathSchema,
  insertConnectionSchema,
  insertMessageSchema,
  insertScholarshipBookmarkSchema,
} from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Users
  app.get("/api/users", async (_req, res) => {
    const users = await storage.getAllUsers();
    res.json(users);
  });

  app.get("/api/users/:id", async (req, res) => {
    const user = await storage.getUser(req.params.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json(user);
  });

  app.post("/api/users", async (req, res) => {
    try {
      const data = insertUserSchema.parse(req.body);
      const user = await storage.createUser(data);
      res.status(201).json(user);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.patch("/api/users/:id/xp", async (req, res) => {
    const { xpChange } = req.body;
    const user = await storage.updateUserXP(req.params.id, xpChange);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json(user);
  });

  app.patch("/api/users/:id/streak", async (req, res) => {
    const user = await storage.updateUserStreak(req.params.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    res.json(user);
  });

  // Contests
  app.get("/api/contests", async (_req, res) => {
    const contests = await storage.getAllContests();
    res.json(contests);
  });

  app.get("/api/contests/:id", async (req, res) => {
    const contest = await storage.getContest(req.params.id);
    if (!contest) {
      return res.status(404).json({ message: "Contest not found" });
    }
    res.json(contest);
  });

  app.post("/api/contests", async (req, res) => {
    try {
      const data = insertContestSchema.parse(req.body);
      const contest = await storage.createContest(data);
      res.status(201).json(contest);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  // Scholarships
  app.get("/api/scholarships", async (_req, res) => {
    const scholarships = await storage.getAllScholarships();
    res.json(scholarships);
  });

  app.get("/api/scholarships/:id", async (req, res) => {
    const scholarship = await storage.getScholarship(req.params.id);
    if (!scholarship) {
      return res.status(404).json({ message: "Scholarship not found" });
    }
    res.json(scholarship);
  });

  app.post("/api/scholarships", async (req, res) => {
    try {
      const data = insertScholarshipSchema.parse(req.body);
      const scholarship = await storage.createScholarship(data);
      res.status(201).json(scholarship);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  // Scholarship Bookmarks
  app.get("/api/bookmarks/:userId", async (req, res) => {
    const bookmarks = await storage.getUserBookmarks(req.params.userId);
    res.json(bookmarks);
  });

  app.post("/api/bookmarks", async (req, res) => {
    try {
      const data = insertScholarshipBookmarkSchema.parse(req.body);
      const bookmark = await storage.createBookmark(data);
      res.status(201).json(bookmark);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.delete("/api/bookmarks", async (req, res) => {
    const { userId, scholarshipId } = req.body;
    const success = await storage.deleteBookmark(userId, scholarshipId);
    if (!success) {
      return res.status(404).json({ message: "Bookmark not found" });
    }
    res.status(204).send();
  });

  // Mentors
  app.get("/api/mentors", async (_req, res) => {
    const mentors = await storage.getAllMentors();
    res.json(mentors);
  });

  app.get("/api/mentors/:id", async (req, res) => {
    const mentor = await storage.getMentor(req.params.id);
    if (!mentor) {
      return res.status(404).json({ message: "Mentor not found" });
    }
    res.json(mentor);
  });

  app.post("/api/mentors", async (req, res) => {
    try {
      const data = insertMentorSchema.parse(req.body);
      const mentor = await storage.createMentor(data);
      res.status(201).json(mentor);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  // Learning Paths
  app.get("/api/learning-paths", async (_req, res) => {
    const paths = await storage.getAllLearningPaths();
    res.json(paths);
  });

  app.get("/api/learning-paths/:id", async (req, res) => {
    const path = await storage.getLearningPath(req.params.id);
    if (!path) {
      return res.status(404).json({ message: "Learning path not found" });
    }
    res.json(path);
  });

  app.post("/api/learning-paths", async (req, res) => {
    try {
      const data = insertLearningPathSchema.parse(req.body);
      const path = await storage.createLearningPath(data);
      res.status(201).json(path);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  // User Progress
  app.get("/api/progress/:userId", async (req, res) => {
    const progress = await storage.getUserAllProgress(req.params.userId);
    res.json(progress);
  });

  app.get("/api/progress/:userId/:learningPathId", async (req, res) => {
    const progress = await storage.getUserProgress(req.params.userId, req.params.learningPathId);
    if (!progress) {
      return res.status(404).json({ message: "Progress not found" });
    }
    res.json(progress);
  });

  // Connections
  app.get("/api/connections/:userId", async (req, res) => {
    const connections = await storage.getUserConnections(req.params.userId);
    res.json(connections);
  });

  app.post("/api/connections", async (req, res) => {
    try {
      const data = insertConnectionSchema.parse(req.body);
      const connection = await storage.createConnection(data);
      res.status(201).json(connection);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.patch("/api/connections/:id", async (req, res) => {
    const { status } = req.body;
    const connection = await storage.updateConnection(req.params.id, status);
    if (!connection) {
      return res.status(404).json({ message: "Connection not found" });
    }
    res.json(connection);
  });

  // Messages
  app.get("/api/messages/:userId", async (req, res) => {
    const messages = await storage.getUserMessages(req.params.userId);
    res.json(messages);
  });

  app.get("/api/messages/:userId1/:userId2", async (req, res) => {
    const conversation = await storage.getConversation(req.params.userId1, req.params.userId2);
    res.json(conversation);
  });

  app.post("/api/messages", async (req, res) => {
    try {
      const data = insertMessageSchema.parse(req.body);
      const message = await storage.createMessage(data);
      
      // Broadcast to WebSocket clients
      wss.clients.forEach((client) => {
        if (client.readyState === WebSocket.OPEN) {
          client.send(JSON.stringify({ type: "new_message", data: message }));
        }
      });
      
      res.status(201).json(message);
    } catch (error: any) {
      res.status(400).json({ message: error.message });
    }
  });

  app.patch("/api/messages/:id/read", async (req, res) => {
    const message = await storage.markMessageAsRead(req.params.id);
    if (!message) {
      return res.status(404).json({ message: "Message not found" });
    }
    res.json(message);
  });

  // Leaderboard
  app.get("/api/leaderboard", async (_req, res) => {
    const users = await storage.getAllUsers();
    const sorted = users.sort((a, b) => b.xp - a.xp).slice(0, 50);
    res.json(sorted);
  });

  const httpServer = createServer(app);

  // WebSocket server for real-time messaging
  const wss = new WebSocketServer({ server: httpServer, path: '/ws' });

  wss.on("connection", (ws) => {
    console.log("Client connected to WebSocket");

    ws.on("message", async (data) => {
      try {
        const parsed = JSON.parse(data.toString());
        
        if (parsed.type === "send_message") {
          const message = await storage.createMessage(parsed.data);
          
          // Broadcast to all clients
          wss.clients.forEach((client) => {
            if (client.readyState === WebSocket.OPEN) {
              client.send(JSON.stringify({ type: "new_message", data: message }));
            }
          });
        }
      } catch (error) {
        console.error("WebSocket error:", error);
      }
    });

    ws.on("close", () => {
      console.log("Client disconnected from WebSocket");
    });
  });

  return httpServer;
}
