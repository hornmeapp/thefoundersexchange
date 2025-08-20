import { type User, type InsertUser, type EmailSubscriber, type InsertEmailSubscriber } from "@shared/schema";
import { randomUUID } from "crypto";

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  insertEmailSubscriber(subscriber: InsertEmailSubscriber): Promise<EmailSubscriber>;
  getEmailSubscriber(email: string): Promise<EmailSubscriber | undefined>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private emailSubscribers: Map<string, EmailSubscriber>;

  constructor() {
    this.users = new Map();
    this.emailSubscribers = new Map();
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(
      (user) => user.username === username,
    );
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async insertEmailSubscriber(insertSubscriber: InsertEmailSubscriber): Promise<EmailSubscriber> {
    const id = randomUUID();
    const subscribedAt = new Date().toISOString();
    const subscriber: EmailSubscriber = { ...insertSubscriber, id, subscribedAt };
    this.emailSubscribers.set(subscriber.email, subscriber);
    return subscriber;
  }

  async getEmailSubscriber(email: string): Promise<EmailSubscriber | undefined> {
    return this.emailSubscribers.get(email);
  }
}

export const storage = new MemStorage();
