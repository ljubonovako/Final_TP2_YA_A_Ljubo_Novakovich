class SensoresController {
  constructor({ listarSensores }) {
    this.listarSensores = listarSensores;

    this.getSensores = this.getSensores.bind(this);
  }

  async getSensores(req, res, next) {
    try {
      const list = await this.listarSensores.execute();
      return res.status(200).json(list);
    } catch (err) {
      return next(err);
    }
  }
}

module.exports = { SensoresController };
