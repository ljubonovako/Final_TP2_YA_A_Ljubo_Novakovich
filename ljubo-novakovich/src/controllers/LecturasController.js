const { validateLecturaPayload } = require("../utils/validation");

class LecturasController {
  constructor({ registrarLectura }) {
    this.registrarLectura = registrarLectura;

    this.postLectura = this.postLectura.bind(this);
  }

  async postLectura(req, res, next) {
    try {
      const lectura = validateLecturaPayload(req.body);
      const result = await this.registrarLectura.execute(lectura);
      return res.status(200).json(result);
    } catch (err) {
      return next(err);
    }
  }
}

module.exports = { LecturasController };
