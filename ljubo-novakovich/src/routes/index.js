const express = require("express");

const { createLecturasRouter } = require("./lecturasRoutes");
const { createSensoresRouter } = require("./sensoresRoutes");
const { createAlertasRouter } = require("./alertasRoutes");

function buildRoutes() {
  const router = express.Router();

  router.use(createLecturasRouter());
  router.use(createSensoresRouter());
  router.use(createAlertasRouter());

  return router;
}

module.exports = { buildRoutes };
