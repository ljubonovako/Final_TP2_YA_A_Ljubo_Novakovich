const { calcularAlerta } = require("../utils/alertLogic");

class RegistrarLectura {
  /**
   * @param {object} deps
   * @param {import("../dao/SensorDaoMem").SensorDaoMem} deps.sensorDao
   */
  constructor({ sensorDao }) {
    this.sensorDao = sensorDao;
  }

  async execute(lectura) {
    const sensor = await this.sensorDao.upsertFromLectura(lectura);

    const alertaTxt = calcularAlerta(sensor.tipo, sensor.valor);

    return { ...sensor.toDTO(), alerta: alertaTxt || null };
  }
}

module.exports = { RegistrarLectura };
