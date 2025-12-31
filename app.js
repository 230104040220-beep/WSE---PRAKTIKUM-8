const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const app = express();

// Import middlewares & routes (Pastikan file-file ini sudah ada isinya)
const systemRoutes = require("./routes/system.routes");
const articlesRoutes = require("./routes/articles.routes");
const notFound = require("./middlewares/notFound.middleware");
const errorHandler = require("./middlewares/error.middleware");

app.use(express.json());
app.use(cors());
app.use(helmet());

app.use(systemRoutes);
app.use("/api/articles", articlesRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;