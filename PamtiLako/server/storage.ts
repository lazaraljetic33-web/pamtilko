import { 
  type User, 
  type InsertUser, 
  type Topic, 
  type InsertTopic,
  type Question,
  type InsertQuestion,
  type UserProgress,
  type InsertUserProgress,
  type StudySession,
  type InsertStudySession,
  type QuestionWithProgress,
  type TopicWithProgress,
  type StudyStats
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // User methods
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Topic methods
  getAllTopics(): Promise<Topic[]>;
  getTopicById(id: string): Promise<Topic | undefined>;
  createTopic(topic: InsertTopic): Promise<Topic>;
  
  // Question methods
  getQuestionsByTopic(topicId: string): Promise<Question[]>;
  getQuestionById(id: string): Promise<Question | undefined>;
  createQuestion(question: InsertQuestion): Promise<Question>;
  getRandomQuestions(limit: number, excludeIds?: string[]): Promise<Question[]>;
  
  // User Progress methods
  getUserProgress(userId: string, questionId: string): Promise<UserProgress | undefined>;
  updateUserProgress(userId: string, questionId: string, progress: Partial<UserProgress>): Promise<UserProgress>;
  getUserProgressByTopic(userId: string, topicId: string): Promise<UserProgress[]>;
  getQuestionsForReview(userId: string): Promise<QuestionWithProgress[]>;
  getNewQuestions(userId: string, limit: number): Promise<QuestionWithProgress[]>;
  getDifficultQuestions(userId: string): Promise<QuestionWithProgress[]>;
  
  // Study Session methods
  createStudySession(session: InsertStudySession): Promise<StudySession>;
  updateStudySession(id: string, session: Partial<StudySession>): Promise<StudySession>;
  getUserSessions(userId: string, limit?: number): Promise<StudySession[]>;
  
  // Stats methods
  getUserStats(userId: string): Promise<StudyStats>;
  getTopicsWithProgress(userId: string): Promise<TopicWithProgress[]>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private topics: Map<string, Topic>;
  private questions: Map<string, Question>;
  private userProgress: Map<string, UserProgress>; // key: userId:questionId
  private studySessions: Map<string, StudySession>;

  constructor() {
    this.users = new Map();
    this.topics = new Map();
    this.questions = new Map();
    this.userProgress = new Map();
    this.studySessions = new Map();
    
    this.initializeDefaultData();
  }

  private initializeDefaultData() {
    // Initialize topics based on the documents
    const defaultTopics: InsertTopic[] = [
      { title: "Pojam ustava", description: "Definicija, postupak promjene i donošenje ustava", icon: "fas fa-book", order: 1 },
      { title: "Odnos ustava i normi", description: "Hijerarhija pravnih akata i princip nadređenosti", icon: "fas fa-layer-group", order: 2 },
      { title: "Ustav i uređenje BiH", description: "Mirovni sporazum, entiteti i država", icon: "fas fa-landmark", order: 3 },
      { title: "Nadležnosti BiH", description: "Odnosi između BiH i entiteta", icon: "fas fa-balance-scale", order: 4 },
      { title: "Parlamentarna skupština", description: "Sastav, izbor, mandat i nadležnosti", icon: "fas fa-users", order: 5 },
      { title: "Predsjedništvo BiH", description: "Izbor, mandat, sastav i nadležnosti", icon: "fas fa-crown", order: 6 },
      { title: "Savjet ministara BiH", description: "Imenovanje, mandat, sastav i nadležnosti", icon: "fas fa-user-tie", order: 7 },
      { title: "Osnovna načela ustava RS", description: "Temelji ustavnog uređenja", icon: "fas fa-gavel", order: 8 },
      { title: "Pismo, jezik i državna obilježja", description: "Službeni jezici i pisma u RS", icon: "fas fa-language", order: 9 },
      { title: "Ustavna prava i slobode", description: "Lična, politička i posebna prava", icon: "fas fa-shield-alt", order: 10 },
      { title: "Prava i dužnosti republike", description: "Nadležnosti republičkih organa", icon: "fas fa-building", order: 11 },
      { title: "Narodna skupština RS", description: "Izbor, nadležnost i način rada", icon: "fas fa-vote-yea", order: 12 },
    ];

    defaultTopics.forEach(topic => {
      const id = randomUUID();
      this.topics.set(id, { ...topic, id });
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getAllTopics(): Promise<Topic[]> {
    return Array.from(this.topics.values()).sort((a, b) => a.order - b.order);
  }

  async getTopicById(id: string): Promise<Topic | undefined> {
    return this.topics.get(id);
  }

  async createTopic(insertTopic: InsertTopic): Promise<Topic> {
    const id = randomUUID();
    const topic: Topic = { ...insertTopic, id };
    this.topics.set(id, topic);
    return topic;
  }

  async getQuestionsByTopic(topicId: string): Promise<Question[]> {
    return Array.from(this.questions.values()).filter(q => q.topicId === topicId);
  }

  async getQuestionById(id: string): Promise<Question | undefined> {
    return this.questions.get(id);
  }

  async createQuestion(insertQuestion: InsertQuestion): Promise<Question> {
    const id = randomUUID();
    const question: Question = { ...insertQuestion, id };
    this.questions.set(id, question);
    return question;
  }

  async getRandomQuestions(limit: number, excludeIds: string[] = []): Promise<Question[]> {
    const allQuestions = Array.from(this.questions.values()).filter(q => !excludeIds.includes(q.id));
    const shuffled = allQuestions.sort(() => Math.random() - 0.5);
    return shuffled.slice(0, limit);
  }

  async getUserProgress(userId: string, questionId: string): Promise<UserProgress | undefined> {
    return this.userProgress.get(`${userId}:${questionId}`);
  }

  async updateUserProgress(userId: string, questionId: string, progress: Partial<UserProgress>): Promise<UserProgress> {
    const key = `${userId}:${questionId}`;
    const existing = this.userProgress.get(key);
    
    if (existing) {
      const updated = { ...existing, ...progress };
      this.userProgress.set(key, updated);
      return updated;
    } else {
      const question = await this.getQuestionById(questionId);
      if (!question) throw new Error("Question not found");
      
      const id = randomUUID();
      const newProgress: UserProgress = {
        id,
        userId,
        questionId,
        topicId: question.topicId,
        easeFactor: 2.5,
        interval: 1,
        repetitions: 0,
        nextReview: new Date(),
        isLearned: false,
        isDifficult: false,
        correctAnswers: 0,
        totalAttempts: 0,
        lastStudied: null,
        ...progress
      };
      
      this.userProgress.set(key, newProgress);
      return newProgress;
    }
  }

  async getUserProgressByTopic(userId: string, topicId: string): Promise<UserProgress[]> {
    return Array.from(this.userProgress.values()).filter(p => 
      p.userId === userId && p.topicId === topicId
    );
  }

  async getQuestionsForReview(userId: string): Promise<QuestionWithProgress[]> {
    const now = new Date();
    const userProgressList = Array.from(this.userProgress.values()).filter(p => 
      p.userId === userId && p.nextReview <= now && p.isLearned
    );
    
    const questionsWithProgress: QuestionWithProgress[] = [];
    for (const progress of userProgressList) {
      const question = await this.getQuestionById(progress.questionId);
      if (question) {
        questionsWithProgress.push({ ...question, progress });
      }
    }
    
    return questionsWithProgress;
  }

  async getNewQuestions(userId: string, limit: number): Promise<QuestionWithProgress[]> {
    const userProgressQuestionIds = Array.from(this.userProgress.values())
      .filter(p => p.userId === userId)
      .map(p => p.questionId);
    
    const newQuestions = Array.from(this.questions.values())
      .filter(q => !userProgressQuestionIds.includes(q.id))
      .slice(0, limit);
    
    return newQuestions.map(question => ({ ...question, progress: undefined }));
  }

  async getDifficultQuestions(userId: string): Promise<QuestionWithProgress[]> {
    const difficultProgress = Array.from(this.userProgress.values()).filter(p => 
      p.userId === userId && p.isDifficult
    );
    
    const questionsWithProgress: QuestionWithProgress[] = [];
    for (const progress of difficultProgress) {
      const question = await this.getQuestionById(progress.questionId);
      if (question) {
        questionsWithProgress.push({ ...question, progress });
      }
    }
    
    return questionsWithProgress;
  }

  async createStudySession(insertSession: InsertStudySession): Promise<StudySession> {
    const id = randomUUID();
    const session: StudySession = { ...insertSession, id };
    this.studySessions.set(id, session);
    return session;
  }

  async updateStudySession(id: string, sessionUpdate: Partial<StudySession>): Promise<StudySession> {
    const existing = this.studySessions.get(id);
    if (!existing) throw new Error("Session not found");
    
    const updated = { ...existing, ...sessionUpdate };
    this.studySessions.set(id, updated);
    return updated;
  }

  async getUserSessions(userId: string, limit: number = 10): Promise<StudySession[]> {
    return Array.from(this.studySessions.values())
      .filter(s => s.userId === userId)
      .sort((a, b) => b.startedAt.getTime() - a.startedAt.getTime())
      .slice(0, limit);
  }

  async getUserStats(userId: string): Promise<StudyStats> {
    const totalQuestions = this.questions.size;
    const userProgressList = Array.from(this.userProgress.values()).filter(p => p.userId === userId);
    
    const learnedQuestions = userProgressList.filter(p => p.isLearned).length;
    const now = new Date();
    const forReview = userProgressList.filter(p => p.nextReview <= now && p.isLearned).length;
    
    // Calculate week streak based on study sessions
    const sessions = await this.getUserSessions(userId, 50);
    let weekStreak = 0;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    for (let i = 0; i < 7; i++) {
      const checkDate = new Date(today);
      checkDate.setDate(today.getDate() - i);
      
      const hasSession = sessions.some(s => {
        const sessionDate = new Date(s.startedAt);
        sessionDate.setHours(0, 0, 0, 0);
        return sessionDate.getTime() === checkDate.getTime();
      });
      
      if (hasSession) {
        weekStreak++;
      } else if (i > 0) {
        break;
      }
    }

    const todayNewQuestions = await this.getNewQuestions(userId, 100);
    const todayReviewQuestions = await this.getQuestionsForReview(userId);
    const todayDifficultQuestions = await this.getDifficultQuestions(userId);

    return {
      totalQuestions,
      learnedQuestions,
      forReview,
      weekStreak,
      todayNewQuestions: Math.min(todayNewQuestions.length, 15),
      todayReviewQuestions: todayReviewQuestions.length,
      todayDifficultQuestions: todayDifficultQuestions.length,
    };
  }

  async getTopicsWithProgress(userId: string): Promise<TopicWithProgress[]> {
    const topics = await this.getAllTopics();
    const topicsWithProgress: TopicWithProgress[] = [];
    
    for (const topic of topics) {
      const questions = await this.getQuestionsByTopic(topic.id);
      const progress = await this.getUserProgressByTopic(userId, topic.id);
      
      const totalQuestions = questions.length;
      const learnedQuestions = progress.filter(p => p.isLearned).length;
      
      let accuracy = 0;
      if (progress.length > 0) {
        const totalCorrect = progress.reduce((sum, p) => sum + p.correctAnswers, 0);
        const totalAttempts = progress.reduce((sum, p) => sum + p.totalAttempts, 0);
        accuracy = totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : 0;
      }

      const nextReview = progress
        .filter(p => p.isLearned)
        .sort((a, b) => a.nextReview.getTime() - b.nextReview.getTime())[0]?.nextReview;

      topicsWithProgress.push({
        ...topic,
        totalQuestions,
        learnedQuestions,
        accuracy,
        nextReview,
      });
    }
    
    return topicsWithProgress;
  }
}

export const storage = new MemStorage();
