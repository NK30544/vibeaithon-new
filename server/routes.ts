import type { Express } from "express";
import { createServer, type Server } from "http";
import { z } from "zod";
import { storage } from "./storage";
import { insertNewsletterSubscriberSchema, insertGalleryImageSchema } from "@shared/schema";
import { sendBulkEmail, generateEmailTemplate } from "./email";
import { ObjectStorageService } from "./objectStorage";

export async function registerRoutes(app: Express): Promise<Server> {
  // Newsletter subscription endpoint
  app.post("/api/newsletter/subscribe", async (req, res) => {
    try {
      const validatedData = insertNewsletterSubscriberSchema.parse(req.body);
      
      // Check if email already exists
      const existingSubscriber = await storage.getNewsletterSubscriberByEmail(validatedData.email);
      if (existingSubscriber) {
        return res.status(400).json({ 
          message: "This email is already subscribed to our newsletter" 
        });
      }

      const subscriber = await storage.createNewsletterSubscriber(validatedData);
      
      res.status(201).json({ 
        message: "Successfully subscribed to newsletter!",
        subscriber: {
          id: subscriber.id,
          email: subscriber.email,
          fullName: subscriber.fullName,
        }
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          message: "Validation error",
          errors: error.errors 
        });
      }
      
      console.error("Newsletter subscription error:", error);
      res.status(500).json({ 
        message: "Failed to subscribe to newsletter" 
      });
    }
  });

  // Get newsletter subscribers count
  app.get("/api/newsletter/count", async (req, res) => {
    try {
      const count = await storage.getNewsletterSubscribersCount();
      res.json({ count });
    } catch (error) {
      console.error("Error getting newsletter count:", error);
      res.status(500).json({ 
        message: "Failed to get subscriber count" 
      });
    }
  });

  // Email schema for validation
  const sendEmailSchema = z.object({
    subject: z.string().min(1, "Subject is required"),
    message: z.string().min(1, "Message is required"),
    fromEmail: z.string().email("Valid email is required"),
    fromName: z.string().min(1, "From name is required"),
  });

  // Send email to all subscribers
  app.post("/api/email/send-bulk", async (req, res) => {
    try {
      const { subject, message, fromEmail, fromName } = sendEmailSchema.parse(req.body);
      
      // Get all subscribers
      const subscribers = await storage.getAllNewsletterSubscribers();
      
      if (subscribers.length === 0) {
        return res.status(400).json({ 
          message: "No subscribers found" 
        });
      }

      const emailList = subscribers.map(sub => sub.email);
      const htmlContent = generateEmailTemplate(message, subject);
      
      const result = await sendBulkEmail({
        to: emailList,
        from: `${fromName} <${fromEmail}>`,
        subject,
        text: message,
        html: htmlContent,
      });

      res.status(200).json({ 
        message: "Email campaign completed",
        result: {
          totalSubscribers: subscribers.length,
          sent: result.sent,
          failed: result.failed,
          success: result.success,
          errors: result.errors,
        }
      });
      
      // Log detailed results for debugging
      console.log(`Email campaign: ${result.sent} sent, ${result.failed} failed`);
      if (result.errors.length > 0) {
        console.log('SendGrid errors:', result.errors);
      }
      console.log('Subscriber emails being sent to:', emailList);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          message: "Validation error",
          errors: error.errors 
        });
      }
      
      console.error("Bulk email error:", error);
      res.status(500).json({ 
        message: "Failed to send emails" 
      });
    }
  });

  // Get all subscribers (for admin use)
  app.get("/api/subscribers", async (req, res) => {
    try {
      const subscribers = await storage.getAllNewsletterSubscribers();
      res.json({ 
        subscribers: subscribers.map(sub => ({
          id: sub.id,
          email: sub.email,
          fullName: sub.fullName,
          experienceLevel: sub.experienceLevel,
          areasOfInterest: sub.areasOfInterest,
          organization: sub.organization,
          role: sub.role,
          subscribedAt: sub.subscribedAt,
        }))
      });
    } catch (error) {
      console.error("Error getting subscribers:", error);
      res.status(500).json({ 
        message: "Failed to get subscribers" 
      });
    }
  });

  // Gallery API endpoints
  app.get("/api/gallery", async (req, res) => {
    try {
      const images = await storage.getActiveGalleryImages();
      res.json({ images });
    } catch (error) {
      console.error("Error getting gallery images:", error);
      res.status(500).json({ message: "Failed to get gallery images" });
    }
  });

  app.get("/api/gallery/all", async (req, res) => {
    try {
      const images = await storage.getAllGalleryImages();
      res.json({ images });
    } catch (error) {
      console.error("Error getting all gallery images:", error);
      res.status(500).json({ message: "Failed to get gallery images" });
    }
  });

  app.post("/api/gallery", async (req, res) => {
    try {
      const imageData = insertGalleryImageSchema.parse(req.body);
      const image = await storage.createGalleryImage(imageData);
      res.status(201).json({ image });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          message: "Validation error",
          errors: error.errors 
        });
      }
      console.error("Error creating gallery image:", error);
      res.status(500).json({ message: "Failed to create gallery image" });
    }
  });

  app.put("/api/gallery/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const updateData = insertGalleryImageSchema.partial().parse(req.body);
      const image = await storage.updateGalleryImage(id, updateData);
      res.json({ image });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ 
          message: "Validation error",
          errors: error.errors 
        });
      }
      console.error("Error updating gallery image:", error);
      res.status(500).json({ message: "Failed to update gallery image" });
    }
  });

  app.delete("/api/gallery/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      await storage.deleteGalleryImage(id);
      res.json({ message: "Gallery image deleted successfully" });
    } catch (error) {
      console.error("Error deleting gallery image:", error);
      res.status(500).json({ message: "Failed to delete gallery image" });
    }
  });

  // File upload endpoints for gallery
  app.post("/api/gallery/upload", async (req, res) => {
    try {
      const objectStorageService = new ObjectStorageService();
      const uploadURL = await objectStorageService.getGalleryImageUploadURL();
      res.json({ uploadURL });
    } catch (error) {
      console.error("Error getting upload URL:", error);
      res.status(500).json({ message: "Failed to get upload URL" });
    }
  });

  // Public object serving endpoint
  app.get("/public-objects/:filePath(*)", async (req, res) => {
    const filePath = req.params.filePath;
    const objectStorageService = new ObjectStorageService();
    try {
      const file = await objectStorageService.searchPublicObject(filePath);
      if (!file) {
        return res.status(404).json({ error: "File not found" });
      }
      objectStorageService.downloadObject(file, res);
    } catch (error) {
      console.error("Error searching for public object:", error);
      return res.status(500).json({ error: "Internal server error" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
