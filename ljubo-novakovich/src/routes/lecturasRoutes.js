const express = require("express");
const { getLecturasController } = require("../factories/controllersFactory");
const { requireJsonContentType } = require("../middlewares/requireJsonContentType");

function createLecturasRouter() {
  const router = express.Router();
  const controller = getLecturasController();

  router.post("/lecturas", requireJsonContentType, controller.postLectura);

  return router;
}

module.exports = { createLecturasRouter };
