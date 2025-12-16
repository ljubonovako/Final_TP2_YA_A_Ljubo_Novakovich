const { Sensor } = require("../models/Sensor");

class SensorDaoMem {
  constructor() {

    this._sensors = new Map();
  }

  async upsertFromLectura({ id, tipo, valor, timestamp }) {
    let sensor = this._sensors.get(id);
    if (!sensor) {
      sensor = new Sensor(id, tipo);
      this._sensors.set(id, sensor);
    }
   
    sensor.updateLectura({ valor, timestamp });
    return sensor;
  }

  async listAll() {
    return Array.from(this._sensors.values());
  }

  async getById(id) {
    return this._sensors.get(id) || null;
  }
}

module.exports = { SensorDaoMem };
