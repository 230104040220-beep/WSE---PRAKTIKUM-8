const app = require("./app");
const logger = require("./utils/logger");
const { port } = require("./config/env");
const { connectDB } = require("./config/db");

async function bootstrap() {
  // 1. Hubungkan ke Database
  await connectDB();

  // 2. Jalankan server
  app.listen(port, () => {
    logger.info({ port }, "Server running");
  });
}

// 3. Panggil fungsi bootstrap
bootstrap();