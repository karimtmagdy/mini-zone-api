import "./alias";
import "@/env";
import { AppConfig } from "@/infra/config/app-config";
import express, { type Express } from "express";
// import { errorHandler } from "./domain/common/middleware/error-handler";
// import { setupRoutes } from "./presentation/routes";

const app = express();
AppConfig(app);

app.get("/", (_req, res) => {
  res.json({ status: "success", message: "welcome to vercel test" });
});


// setupRoutes(app);
// app.use(errorHandler);

export default app;
