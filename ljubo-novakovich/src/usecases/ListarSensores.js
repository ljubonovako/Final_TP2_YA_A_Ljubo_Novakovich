class ListarSensores {
  constructor({ sensorDao }) {
    this.sensorDao = sensorDao;
  }

  async execute() {
    const sensors = await this.sensorDao.listAll();
    return sensors.map((s) => s.toDTO());
  }
}

module.exports = { ListarSensores };
