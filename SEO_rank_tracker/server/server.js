import 'dotenv/config'; // LINE 1: Idhu dhaan eppovume top-la irukkanum!
import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import authRouter from "./routes/authRoutes.js";
import rankRouter from "./routes/rankRoutes.js";
import analysisRouter from "./routes/analysisRoutes.js";
import { startRankTrackingCron } from "./cron/rankTrackingCron.js";

const app = express();

// 1. CORS CONFIGURATION (Explicit safe headers added bro)
app.use(
  cors({
    origin: "*", 
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
  })
);

app.use(express.json());

// 2. HARD-CONFIGURED FALLBACKS (Database and JWT Token Secret)
// Oruvela process.env missed-na kooda, bypass panni crash aagama thadukum bro!

// Database connection string fallback
if (!process.env.MONGO_URI) {
  process.env.MONGO_URI = "mongodb+srv://abdullahaasif1928:Aasifmongodb123@cluster0.p76yv.mongodb.net/seo-ranking";
}

// 🔥 Real culprit error fix: JWT Secret explicit injection fallback 🔥
if (!process.env.JWT_SECRET) {
  process.env.JWT_SECRET = "super_secret_token_key_123_rank_pilot";
}

// Env variables clear aanadhuku apram DB connect பண்ணுறோம் bro
connectDB();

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