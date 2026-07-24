import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import rateLimit from "express-rate-limit";
import { loadEnvironment } from "./config/env.js";
import authRoutes from "./routes/authRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";
import demoRoutes from "./routes/demoRoutes.js";
import careerRoutes from "./routes/careerRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import { errorHandler } from "./middleware/errorHandler.js";

loadEnvironment();

const app = express();

app.use(helmet());

// CLIENT_URL may be a comma-separated list (e.g. custom domain + Netlify
// subdomain). The `cors` package echoes back a plain-string `origin` value
// verbatim for every request regardless of the actual request's Origin,
// which breaks CORS whenever the site is reachable under more than one
// domain - so origins are validated dynamically against the allowlist here.
const allowedOrigins = (process.env.CLIENT_URL || "http://localhost:5173")
  .split(",")
  .map((value) => value.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
  })
);
app.use(express.json());
app.use(cookieParser());
app.use(morgan("tiny"));
app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    standardHeaders: true,
    legacyHeaders: false,
  })
);

app.get("/api/health", (_req, res) => {
  res.status(200).json({ success: true, message: "OK", data: {} });
});

app.use("/api/auth", authRoutes);
app.use("/api/contact", contactRoutes);
app.use("/api/demo", demoRoutes);
app.use("/api/career", careerRoutes);
app.use("/api/admin", adminRoutes);

app.use(errorHandler);

export default app;
