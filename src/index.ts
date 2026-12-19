import { addAlias } from "module-alias";
import path from "node:path";
import dotenv from "dotenv";

dotenv.config({ path: path.resolve(process.cwd(), ".env") });

addAlias("@", __dirname);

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
