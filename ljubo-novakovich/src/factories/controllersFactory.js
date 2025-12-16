const { LecturasController } = require("../controllers/LecturasController");
const { SensoresController } = require("../controllers/SensoresController");
const { AlertasController } = require("../controllers/AlertasController");

const {
  getRegistrarLectura,
  getListarSensores,
  getListarAlertasActivas,
} = require("./useCasesFactory");

function getLecturasController() {
  return new LecturasController({ registrarLectura: getRegistrarLectura() });
}

function getSensoresController() {
  return new SensoresController({ listarSensores: getListarSensores() });
}

function getAlertasController() {
  return new AlertasController({ listarAlertasActivas: getListarAlertasActivas() });
}

module.exports = {
  getLecturasController,
  getSensoresController,
  getAlertasController,
};
