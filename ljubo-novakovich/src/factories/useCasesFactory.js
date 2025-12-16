const { SensorDaoMem } = require("../dao/SensorDaoMem");

const { RegistrarLectura } = require("../usecases/RegistrarLectura");
const { ListarSensores } = require("../usecases/ListarSensores");
const { ListarAlertasActivas } = require("../usecases/ListarAlertasActivas");

// Singleton en memoria
const sensorDao = new SensorDaoMem();

function getRegistrarLectura() {
  return new RegistrarLectura({ sensorDao });
}

function getListarSensores() {
  return new ListarSensores({ sensorDao });
}

function getListarAlertasActivas() {
  return new ListarAlertasActivas({ sensorDao });
}

module.exports = {
  getRegistrarLectura,
  getListarSensores,
  getListarAlertasActivas
};
