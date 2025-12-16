const { calcularAlerta } = require("../utils/alertLogic");

class ListarAlertasActivas {
  constructor({ sensorDao }) {
    this.sensorDao = sensorDao;
  }

  async execute() {
    const sensors = await this.sensorDao.listAll();
    return sensors
      .map((s) => {
        const dto = s.toDTO();
        const alerta = dto.valor === null ? null : calcularAlerta(dto.tipo, dto.valor);
        return alerta ? { ...dto, alerta } : null;
      })
      .filter(Boolean);
  }
}

module.exports = { ListarAlertasActivas };
