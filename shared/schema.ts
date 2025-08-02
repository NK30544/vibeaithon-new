import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer, boolean, serial } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const newsletterSubscribers = pgTable("newsletter_subscribers", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: text("email").notNull().unique(),
  fullName: text("full_name").notNull(),
  experienceLevel: text("experience_level").notNull(),
  areasOfInterest: text("areas_of_interest").array().notNull(),
  projectIdeas: text("project_ideas"),
  phoneNumber: text("phone_number"),
  organization: text("organization"),
  role: text("role"),
  githubProfile: text("github_profile"),
  linkedinProfile: text("linkedin_profile"),
  teamSize: text("team_size"),
  previousHackathons: text("previous_hackathons"),
  subscribedAt: timestamp("subscribed_at").defaultNow().notNull(),
});

export const galleryImages = pgTable("gallery_images", {
  id: serial("id").primaryKey(),
  title: varchar("title", { length: 255 }).notNull(),
  description: text("description"),
  imageUrl: varchar("image_url", { length: 500 }).notNull(),
  displayOrder: integer("display_order").default(0),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export const insertNewsletterSubscriberSchema = createInsertSchema(newsletterSubscribers).pick({
  email: true,
  fullName: true,
  experienceLevel: true,
  areasOfInterest: true,
  projectIdeas: true,
  phoneNumber: true,
  organization: true,
  role: true,
  githubProfile: true,
  linkedinProfile: true,
  teamSize: true,
  previousHackathons: true,
}).extend({
  email: z.string().email("Please enter a valid email address"),
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  experienceLevel: z.enum(["beginner", "intermediate", "advanced", "expert"], {
    required_error: "Please select your experience level",
  }),
  areasOfInterest: z.array(z.string()).min(1, "Please select at least one area of interest"),
  projectIdeas: z.string().optional(),
  phoneNumber: z.string().optional(),
  organization: z.string().optional(),
  role: z.string().optional(),
  githubProfile: z.string().url("Please enter a valid GitHub URL").optional().or(z.literal("")),
  linkedinProfile: z.string().url("Please enter a valid LinkedIn URL").optional().or(z.literal("")),
  teamSize: z.enum(["solo", "2-3", "4-5", "6+"], {
    required_error: "Please select your preferred team size",
  }).optional(),
  previousHackathons: z.enum(["none", "1-2", "3-5", "5+"], {
    required_error: "Please select your hackathon experience",
  }).optional(),
});

export const insertGalleryImageSchema = createInsertSchema(galleryImages).pick({
  title: true,
  description: true,
  imageUrl: true,
  displayOrder: true,
  isActive: true,
}).extend({
  title: z.string().min(1, "Title is required"),
  description: z.string().optional(),
  imageUrl: z.string().min(1, "Image URL is required").refine(
    (url) => url.startsWith('http') || url.startsWith('/'),
    "Please enter a valid image URL or path"
  ),
  displayOrder: z.number().optional(),
  isActive: z.boolean().optional(),
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertNewsletterSubscriber = z.infer<typeof insertNewsletterSubscriberSchema>;
export type NewsletterSubscriber = typeof newsletterSubscribers.$inferSelect;
export type InsertGalleryImage = z.infer<typeof insertGalleryImageSchema>;
export type GalleryImage = typeof galleryImages.$inferSelect;
