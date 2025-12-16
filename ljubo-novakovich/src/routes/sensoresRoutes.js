const express = require("express");
const { getSensoresController } = require("../factories/controllersFactory");

function createSensoresRouter() {
  const router = express.Router();
  const controller = getSensoresController();

  router.get("/sensores", controller.getSensores);

  return router;
}

module.exports = { createSensoresRouter };
