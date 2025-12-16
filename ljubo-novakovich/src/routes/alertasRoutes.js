const express = require("express");
const { getAlertasController } = require("../factories/controllersFactory");

function createAlertasRouter() {
  const router = express.Router();
  const controller = getAlertasController();

  router.get("/alertas", controller.getAlertas);

  return router;
}

module.exports = { createAlertasRouter };
