import 'dotenv/config'; // LINE 1: Idhu dhaan eppovume top-la irukkanum, appadhan variables modhalla load aagum!
import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import authRouter from "./routes/authRoutes.js";
import rankRouter from "./routes/rankRoutes.js";
import analysisRouter from "./routes/analysisRoutes.js";
import { startRankTrackingCron } from "./cron/rankTrackingCron.js";

// Database Connection
connectDB();

const app = express();

// CORS Configuration
app.use(
  cors({
    origin: "*", 
    credentials: true,
  })
);

app.use(express.json());

// Routes
app.get("/", (req, res) => res.send("Server is running"));
app.use("/api/auth", authRouter);
app.use("/api/rank", rankRouter);
app.use("/api/analysis", analysisRouter);

// Start Cron Jobs
startRankTrackingCron();

// Port Selection (Render dynamic-ah port tharuvanga, illana 5000)
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));