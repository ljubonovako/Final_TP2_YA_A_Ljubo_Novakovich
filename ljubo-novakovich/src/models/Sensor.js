class Sensor {
  constructor(id, tipo) {
    this.id = id;
    this.tipo = tipo;
    this.valor = null;
    this.timestamp = null;
  }

  updateLectura({ valor, timestamp }) {
    this.valor = valor;
    this.timestamp = timestamp;
  }

  toDTO() {
    return {
      id: this.id,
      tipo: this.tipo,
      valor: this.valor,
      timestamp: this.timestamp,
    };
  }
}

module.exports = { Sensor };
