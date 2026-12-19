import "@/env";
import "@/processes";
import { logger } from "@/domain/common/lib/logger";
import { app } from "@/index";
import { connectDB } from "@/infra/config/db";

void (async () => {
  try {
    // 1. ensure database is connected
    await connectDB();

    // 2. start the server after db is ready
    app.listen(process.env.PORT, () => {
      logger.log(`Server is started on ${String(process.env.PORT)}`);
    });
  } catch (error) {
    logger.error("Failed to start server:", error);
    process.exit(1);
  }
})();
