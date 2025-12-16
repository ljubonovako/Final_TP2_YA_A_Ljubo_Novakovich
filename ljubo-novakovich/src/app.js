const express = require("express");
const morgan = require("morgan");

const { buildRoutes } = require("./routes");
const { errorHandler, notFoundHandler } = require("./middlewares/errorHandlers");

function createApp() {
  const app = express();

 
  app.use(morgan("dev"));
  app.use(express.json({ strict: true }));
  app.use(buildRoutes());
  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}

module.exports = { createApp };
