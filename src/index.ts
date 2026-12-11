import dotenv from "dotenv";
import path from "path";
import express from "express";

dotenv.config({
  path: path.resolve(process.cwd(), "env/.env"),
});
const app = express();

app.use(express.json());

export { app };
