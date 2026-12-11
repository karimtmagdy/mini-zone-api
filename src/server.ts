import dotenv from "dotenv";
import path from "path";
import "@/processes";
import { app } from "@/index";
import { logger } from "@/domain/common/lib/logger";
import { connectDB } from "@/infra/config/server/db";

dotenv.config({
  path: path.resolve(process.cwd(), "env/.env"),
});

void (async () => {
  try {
    // 1. ensure database is connected
    await connectDB();

    // 2. start the server after db is ready
    app.listen(process.env.PORT, () => {
      logger.log(`Server is started on ${process.env.PORT}`);
    });
  } catch (error) {
    logger.error("Failed to start server:", error);
    process.exit(1);
  }
})();
