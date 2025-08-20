import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertEmailSubscriberSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Email subscription endpoint
  app.post("/api/subscribe", async (req, res) => {
    try {
      const { email } = insertEmailSubscriberSchema.parse(req.body);
      
      // Extract datacenter from API key
      const datacenter = process.env.MAILCHIMP_API_KEY?.split('-')[1];
      if (!datacenter) {
        throw new Error('Invalid Mailchimp API key format');
      }
      
      // Add to Mailchimp
      const mailchimpResponse = await fetch(
        `https://${datacenter}.api.mailchimp.com/3.0/lists/${process.env.MAILCHIMP_LIST_ID}/members`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Basic ${Buffer.from(`anystring:${process.env.MAILCHIMP_API_KEY}`).toString('base64')}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            email_address: email,
            status: 'subscribed',
          }),
        }
      );

      if (!mailchimpResponse.ok) {
        const error = await mailchimpResponse.json();
        if (error.title === 'Member Exists') {
          return res.status(400).json({ error: 'Email already subscribed' });
        }
        throw new Error(error.detail || 'Mailchimp error');
      }

      // Also store in our database
      await storage.insertEmailSubscriber({ email });
      
      res.json({ success: true, message: 'Successfully subscribed!' });
    } catch (error: any) {
      console.error('Subscription error:', error);
      if (error.message.includes('duplicate key')) {
        return res.status(400).json({ error: 'Email already subscribed' });
      }
      res.status(500).json({ error: 'Failed to subscribe' });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}