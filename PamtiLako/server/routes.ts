import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertUserProgressSchema, insertStudySessionSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Get all topics
  app.get("/api/topics", async (req, res) => {
    try {
      const topics = await storage.getAllTopics();
      res.json(topics);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch topics" });
    }
  });

  // Get topics with user progress
  app.get("/api/topics/progress/:userId", async (req, res) => {
    try {
      const { userId } = req.params;
      const topicsWithProgress = await storage.getTopicsWithProgress(userId);
      res.json(topicsWithProgress);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch topics with progress" });
    }
  });

  // Get questions by topic
  app.get("/api/topics/:topicId/questions", async (req, res) => {
    try {
      const { topicId } = req.params;
      const questions = await storage.getQuestionsByTopic(topicId);
      res.json(questions);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch questions" });
    }
  });

  // Get user stats
  app.get("/api/users/:userId/stats", async (req, res) => {
    try {
      const { userId } = req.params;
      const stats = await storage.getUserStats(userId);
      res.json(stats);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch user stats" });
    }
  });

  // Get questions for review
  app.get("/api/users/:userId/review", async (req, res) => {
    try {
      const { userId } = req.params;
      const questions = await storage.getQuestionsForReview(userId);
      res.json(questions);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch review questions" });
    }
  });

  // Get new questions
  app.get("/api/users/:userId/new", async (req, res) => {
    try {
      const { userId } = req.params;
      const limit = parseInt(req.query.limit as string) || 15;
      const questions = await storage.getNewQuestions(userId, limit);
      res.json(questions);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch new questions" });
    }
  });

  // Get difficult questions
  app.get("/api/users/:userId/difficult", async (req, res) => {
    try {
      const { userId } = req.params;
      const questions = await storage.getDifficultQuestions(userId);
      res.json(questions);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch difficult questions" });
    }
  });

  // Get random questions for quiz
  app.get("/api/quiz/random", async (req, res) => {
    try {
      const limit = parseInt(req.query.limit as string) || 10;
      const excludeIds = req.query.exclude ? (req.query.exclude as string).split(',') : [];
      const questions = await storage.getRandomQuestions(limit, excludeIds);
      res.json(questions);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch quiz questions" });
    }
  });

  // Update user progress
  app.post("/api/users/:userId/progress/:questionId", async (req, res) => {
    try {
      const { userId, questionId } = req.params;
      const progressData = req.body;
      
      const progress = await storage.updateUserProgress(userId, questionId, progressData);
      res.json(progress);
    } catch (error) {
      res.status(500).json({ message: "Failed to update progress" });
    }
  });

  // Create study session
  app.post("/api/sessions", async (req, res) => {
    try {
      const sessionData = insertStudySessionSchema.parse(req.body);
      const session = await storage.createStudySession(sessionData);
      res.json(session);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ message: "Invalid session data", errors: error.errors });
      } else {
        res.status(500).json({ message: "Failed to create session" });
      }
    }
  });

  // Update study session
  app.patch("/api/sessions/:sessionId", async (req, res) => {
    try {
      const { sessionId } = req.params;
      const sessionData = req.body;
      
      const session = await storage.updateStudySession(sessionId, sessionData);
      res.json(session);
    } catch (error) {
      res.status(500).json({ message: "Failed to update session" });
    }
  });

  // Get user sessions
  app.get("/api/users/:userId/sessions", async (req, res) => {
    try {
      const { userId } = req.params;
      const limit = parseInt(req.query.limit as string) || 10;
      const sessions = await storage.getUserSessions(userId, limit);
      res.json(sessions);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch sessions" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
