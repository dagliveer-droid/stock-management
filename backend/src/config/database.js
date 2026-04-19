import mongoose from "mongoose";
import { seedInventory } from "../services/seed-service.js";

let hasConnected = false;

export const connectDatabase = async () => {
  if (hasConnected) return;

  const mongodbUri = process.env.MONGODB_URI;

  if (!mongodbUri) {
    throw new Error("Missing MONGODB_URI environment variable.");
  }

  try {
    console.log("🔄 Connecting to MongoDB...");

    mongoose.set("strictQuery", true);

    await mongoose.connect(mongodbUri, {
      serverSelectionTimeoutMS: 5000
    });

    console.log("✅ MongoDB connected");

    console.log("🌱 Seeding inventory...");
    await seedInventory();

    console.log("✅ Seeding done");

    hasConnected = true;

  } catch (error) {
    console.error("❌ Database connection error:", error);
    process.exit(1);
  }
};