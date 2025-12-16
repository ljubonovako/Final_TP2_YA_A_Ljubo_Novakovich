class AlertasController {
  constructor({ listarAlertasActivas }) {
    this.listarAlertasActivas = listarAlertasActivas;

    this.getAlertas = this.getAlertas.bind(this);
  }

  async getAlertas(req, res, next) {
    try {
      const list = await this.listarAlertasActivas.execute();
      return res.status(200).json(list);
    } catch (err) {
      return next(err);
    }
  }
}

module.exports = { AlertasController };
