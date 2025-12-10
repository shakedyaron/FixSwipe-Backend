import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "./config/db";
import plumberRoutes from "./routes/plumberRoute";
import leadRoutes from "./routes/leadRoute";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/plumbers", plumberRoutes);
app.use("/api/leads", leadRoutes);

// בריאות פשוטה
app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

// DB + Server
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
});
