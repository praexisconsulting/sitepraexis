import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { sendContactEmail } from "./email";
import { z } from "zod";

const rateLimitMap = new Map<string, number>();
const RATE_LIMIT_MS = 30000;

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  app.post(api.contact.submit.path, async (req, res) => {
    try {
      const clientIp = req.ip || req.socket.remoteAddress || "unknown";
      const lastSubmission = rateLimitMap.get(clientIp);
      if (lastSubmission && Date.now() - lastSubmission < RATE_LIMIT_MS) {
        return res.status(429).json({ message: "Aguarde antes de enviar outra mensagem." });
      }

      const input = api.contact.submit.input.parse(req.body);

      const submission = await storage.createContactSubmission(input);

      rateLimitMap.set(clientIp, Date.now());

      const emailSent = await sendContactEmail({
        name: input.name,
        email: input.email,
        company: input.company,
        message: input.message,
      });

      if (!emailSent) {
        console.warn("Email sending failed but submission was saved.");
      }

      res.status(201).json(submission);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  return httpServer;
}
