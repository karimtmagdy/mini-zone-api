import mongoose from "mongoose";
import type { Router } from "express";

declare global {
  interface MongooseCache {
    promise: Promise<typeof mongoose> | null;
  }
}
declare global {
  var __mongoose_cache: MongooseCache | undefined;
}

declare global {
  interface Route {
    path: string;
    router: Router;
  }
}

export {};
