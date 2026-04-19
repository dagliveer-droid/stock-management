import cors from "cors";
import express from "express";
import { errorHandler, notFoundHandler } from "./middleware/error-middleware.js";
import inventoryRouter from "./routes/inventory-routes.js";

export const createApp = () => {
  const app = express();

  app.use(
    cors({
      origin: process.env.CORS_ORIGIN || "http://localhost:5173",
    }),
  );
  app.use(express.json());

  app.get("/api/health", (_request, response) => {
    response.json({ status: "ok" });
  });

  app.use("/api/inventory", inventoryRouter);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
};
