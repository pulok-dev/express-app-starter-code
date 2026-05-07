import express, { type Express, type Request, type Response } from "express";
import cors from "cors";
import compression from "compression";

const app: Express = express();

// Middleware
app.use(cors()); // Enables Cross-Origin Resource Sharing
app.use(compression()); // Compresses response bodies for faster delivery
app.use(express.json()); // Parse incoming JSON requests

// Default route for testing
app.get("/", (req: Request, res: Response) => {
  res.status(200).json({ message: "API is running" });
});

// Handle 404 errors
app.use((req: Request, res: Response) => {
  res.status(404).json({ message: "Not Found" });
});

export default app;
