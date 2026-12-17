import express from "express";
import cors from "cors";
import morgan from "morgan";
import rateLimit from "express-rate-limit";
import authRoutes from "./routes/authRoutes.js";
import complaintRoutes from "./routes/complaintRoutes.js";
import { notFound, errorHandler } from "./middleware/errorMiddleware.js";

const app = express();

app.use(cors({
  origin: process.env.CLIENT_URL || "http://localhost:5174",
  credentials: true
}));
app.use(express.json({ limit: "1mb" }));
app.use(morgan("dev"));
app.use("/api", rateLimit({ windowMs: 15 * 60 * 1000, max: 200 }));
app.get("/api/health", (_req, res) => res.json({ status: "ok", service: "ResolveIt API" }));
app.use("/api/auth", authRoutes);
app.use("/api/complaints", complaintRoutes);
app.use(notFound);
app.use(errorHandler);
export default app;