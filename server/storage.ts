import { users, newsletterSubscribers, galleryImages, type User, type InsertUser, type NewsletterSubscriber, type InsertNewsletterSubscriber, type GalleryImage, type InsertGalleryImage } from "@shared/schema";
import { db } from "./db";
import { eq, count, desc } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  createNewsletterSubscriber(subscriber: InsertNewsletterSubscriber): Promise<NewsletterSubscriber>;
  getNewsletterSubscriberByEmail(email: string): Promise<NewsletterSubscriber | undefined>;
  getNewsletterSubscribersCount(): Promise<number>;
  getAllNewsletterSubscribers(): Promise<NewsletterSubscriber[]>;
  
  // Gallery methods
  createGalleryImage(image: InsertGalleryImage): Promise<GalleryImage>;
  getAllGalleryImages(): Promise<GalleryImage[]>;
  getActiveGalleryImages(): Promise<GalleryImage[]>;
  updateGalleryImage(id: number, image: Partial<InsertGalleryImage>): Promise<GalleryImage>;
  deleteGalleryImage(id: number): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async createNewsletterSubscriber(insertSubscriber: InsertNewsletterSubscriber): Promise<NewsletterSubscriber> {
    const [subscriber] = await db
      .insert(newsletterSubscribers)
      .values(insertSubscriber)
      .returning();
    return subscriber;
  }

  async getNewsletterSubscriberByEmail(email: string): Promise<NewsletterSubscriber | undefined> {
    const [subscriber] = await db
      .select()
      .from(newsletterSubscribers)
      .where(eq(newsletterSubscribers.email, email));
    return subscriber || undefined;
  }

  async getNewsletterSubscribersCount(): Promise<number> {
    const [result] = await db
      .select({ count: count() })
      .from(newsletterSubscribers);
    return result.count;
  }

  async getAllNewsletterSubscribers(): Promise<NewsletterSubscriber[]> {
    const subscribers = await db
      .select()
      .from(newsletterSubscribers)
      .orderBy(desc(newsletterSubscribers.subscribedAt));
    
    // Deduplicate by email (case-insensitive), keeping the most recent subscription
    const emailMap = new Map<string, NewsletterSubscriber>();
    
    for (const subscriber of subscribers) {
      const emailKey = subscriber.email.toLowerCase();
      const existing = emailMap.get(emailKey);
      
      if (!existing || new Date(subscriber.subscribedAt) > new Date(existing.subscribedAt)) {
        emailMap.set(emailKey, subscriber);
      }
    }
    
    return Array.from(emailMap.values());
  }

  // Gallery methods
  async createGalleryImage(insertImage: InsertGalleryImage): Promise<GalleryImage> {
    const [image] = await db
      .insert(galleryImages)
      .values(insertImage)
      .returning();
    return image;
  }

  async getAllGalleryImages(): Promise<GalleryImage[]> {
    return await db
      .select()
      .from(galleryImages)
      .orderBy(desc(galleryImages.displayOrder), desc(galleryImages.createdAt));
  }

  async getActiveGalleryImages(): Promise<GalleryImage[]> {
    return await db
      .select()
      .from(galleryImages)
      .where(eq(galleryImages.isActive, true))
      .orderBy(desc(galleryImages.displayOrder), desc(galleryImages.createdAt));
  }

  async updateGalleryImage(id: number, updateData: Partial<InsertGalleryImage>): Promise<GalleryImage> {
    const [image] = await db
      .update(galleryImages)
      .set(updateData)
      .where(eq(galleryImages.id, id))
      .returning();
    return image;
  }

  async deleteGalleryImage(id: number): Promise<void> {
    await db
      .delete(galleryImages)
      .where(eq(galleryImages.id, id));
  }
}

export const storage = new DatabaseStorage();
