const app = require("./app");
const logger = require("./utils/logger");
const { port } = require("./config/env");
const { connectDB } = require("./config/db");

async function bootstrap() {
  // Menghubungkan ke Database
  await connectDB();

  // Menjalankan server pada port yang ditentukan
  app.listen(port, () => {
    logger.info({ port }, "Server running");
  });
}

bootstrap();