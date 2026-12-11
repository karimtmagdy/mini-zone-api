import dotenv from "dotenv";
import path from "path";
import express from "express";
import { AppConfig } from "@/infra/config/app-config";
import { setupRoutes } from "./presentation/routes";

dotenv.config({
  path: path.resolve(process.cwd(), "env/.env"),
});
const app = express();
AppConfig(app);

setupRoutes(app);
export { app };
