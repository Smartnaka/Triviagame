import { users, type User, type InsertUser } from "@shared/schema";

interface LeaderboardEntry {
  playerName: string;
  score: number;
  timestamp: number;
}

export interface IStorage {
  getUser(id: number): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  addLeaderboardEntry(playerName: string, score: number): void;
  getLeaderboard(): LeaderboardEntry[];
}

export class MemStorage implements IStorage {
  private users: Map<number, User>;
  private leaderboard: LeaderboardEntry[];
  currentId: number;

  constructor() {
    this.users = new Map();
    this.leaderboard = [];
    this.currentId = 1;
  }

  async getUser(id: number): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = this.currentId++;
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  addLeaderboardEntry(playerName: string, score: number): void {
    this.leaderboard.push({
      playerName,
      score,
      timestamp: Date.now()
    });
    this.leaderboard.sort((a, b) => b.score - a.score);
    this.leaderboard = this.leaderboard.slice(0, 10);
  }

  getLeaderboard(): LeaderboardEntry[] {
    return this.leaderboard;
  }
}

export const storage = new MemStorage();
