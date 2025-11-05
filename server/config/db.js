import mongoose from "mongoose";

/**
 * Connect to MongoDB using MONGODB_URI from environment.
 */
export async function connectDB() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.error("MONGODB_URI not found in environment");
    process.exit(1);
  }

  try {
    await mongoose.connect(uri, {
      // Mongoose 7 no longer needs many options, but keep safe defaults
      // Keep connection stable in production use
      autoIndex: true,
    });
    console.log("MongoDB connected");
  } catch (err) {
    console.error("Failed to connect to MongoDB:", err.message || err);
    process.exit(1);
  }
}
