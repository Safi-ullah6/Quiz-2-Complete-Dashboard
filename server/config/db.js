import mongoose from "mongoose";

/**
 * Connect to MongoDB using MONGODB_URI from environment.
 */
export async function connectDB() {
  // Allow using a local MongoDB by default for development when MONGODB_URI is not set.
  const defaultLocal = "mongodb://127.0.0.1:27017/male-fashion";
  const uri = process.env.MONGODB_URI || defaultLocal;

  if (!process.env.MONGODB_URI) {
    console.warn(
      "MONGODB_URI not set — falling back to local MongoDB:",
      defaultLocal
    );
  }

  try {
    await mongoose.connect(uri, {
      // Mongoose 7 no longer needs many options, but keep safe defaults
      autoIndex: true,
    });
    console.log("MongoDB connected to:", uri);
  } catch (err) {
    console.error("Failed to connect to MongoDB:", err.message || err);
    process.exit(1);
  }
}
