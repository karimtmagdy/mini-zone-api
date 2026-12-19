import cookieParser from "cookie-parser";
import express, { type Express } from "express";
import { httpLogger } from "../../domain/common/lib/logger";
import { corsOption } from "./cors-option";

export const AppConfig = (app: Express) => {
  //   - trust proxy middleware client ip
  app.set("trust proxy", 1);
  //   - cross origin resource sharing middleware
  app.use(corsOption());
  //   - json parser middleware size limit to prevent attack from large body size
  app.use(express.json({ limit: "10kb" }));
  //   - urlencoded parser middleware parse urlencoded body
  app.use(express.urlencoded({ extended: false }));
  //   - cookie parser middleware parse cookie body
  app.use(cookieParser());
  //   - req logging pino middleware
  app.use(httpLogger);
};
