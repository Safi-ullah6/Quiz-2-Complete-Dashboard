import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

// Load .env from the server folder first; if MONGODB_URI isn't set,
// also attempt to load the project's root .env (monorepo layout).
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, ".env") });
if (!process.env.MONGODB_URI) {
  dotenv.config({ path: path.resolve(__dirname, "..", ".env") });
}

import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import authRoutes from "./routes/auth.js";
import dashboardRoutes from "./routes/dashboard.js";
import productsRoutes from "./routes/products.js";
import adminRoutes from "./routes/admin.js";

const PORT = process.env.PORT || 4000;

async function start() {
  await connectDB();

  const app = express();
  app.use(cors());
  app.use(express.json());

  // Mount API routes
  app.use("/api", authRoutes);
  app.use("/api", dashboardRoutes);
  app.use("/api/products", productsRoutes);
  app.use("/api/admin", adminRoutes);

  // Generic 404
  app.use((req, res) => {
    res.status(404).json({ error: "Not found" });
  });

  // Error handler
  app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  });

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

start().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
