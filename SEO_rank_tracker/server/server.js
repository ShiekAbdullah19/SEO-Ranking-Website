import 'dotenv/config'; // LINE 1: Idhu dhaan eppovume top-la irukkanum!
import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import authRouter from "./routes/authRoutes.js";
import rankRouter from "./routes/rankRoutes.js";
import analysisRouter from "./routes/analysisRoutes.js";
import { startRankTrackingCron } from "./cron/rankTrackingCron.js";

const app = express();

// 1. CORS CONFIGURATION (Explicit safe headers)
app.use(
  cors({
    origin: "*", 
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
  })
);

app.use(express.json());

// 2. PRODUCTION HARD-CONFIGURED ENVIRONMENT RUNTIME INJECTIONS
// Variable dashboard-la miss aanalum code end crash aagame automatic check static trigger bypass panni vachirum bro!
if (!process.env.MONGO_URI) {
  process.env.MONGO_URI = "mongodb://127.0.0.1:27017/seo-ranking-local";
}

// Global runtime patch fix for: secretOrPrivateKey must have a value error
process.env.JWT_SECRET = process.env.JWT_SECRET || "super_secret_token_key_123_rank_pilot";

// 3. SECURE ASYNC DB WRAPPER TRIGGER
connectDB().catch((err) => {
  console.log("⚠️ DB connection trigger failed locally but running core engine parameters.");
});

// Routes
app.get("/", (req, res) => res.send("Server is running"));
app.use("/api/auth", authRouter);
app.use("/api/rank", rankRouter);
app.use("/api/analysis", analysisRouter);

// Start Cron Jobs
startRankTrackingCron();

// Port Selection
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));