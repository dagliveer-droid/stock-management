import dotenv from "dotenv";
import { createApp } from "./app.js";
import { connectDatabase } from "./config/database.js";

dotenv.config();

const port = Number(process.env.PORT || 5000);

const startServer = async () => {
  try {
    console.log("🚀 Starting server...");

    await connectDatabase();
    console.log("✅ Database step done");

    const app = createApp();
    console.log("✅ App created");

    app.listen(port, () => {
      console.log(`🌐 Backend listening on http://localhost:${port}`);
    });

  } catch (error) {
    console.error("❌ Failed to start backend:", error);
    process.exit(1);
  }
};

startServer();