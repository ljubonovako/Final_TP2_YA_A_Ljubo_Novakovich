const { AppError } = require("./AppError");

const TIPOS_VALIDOS = ["TEMPERATURA", "HUMEDAD", "CO2"];
const ID_REGEX = /^[A-Za-z0-9]{8}$/;

function validateLecturaPayload(payload) {
  if (!payload || typeof payload !== "object") {
    throw AppError.badRequest("Body JSON inválido");
  }

  const { id, tipo, valor, timestamp } = payload;

  if (typeof id !== "string" || !ID_REGEX.test(id)) {
    throw AppError.badRequest(
      "id inválido: debe tener exactamente 8 caracteres alfanuméricos"
    );
  }

  if (typeof tipo !== "string" || !TIPOS_VALIDOS.includes(tipo)) {
    throw AppError.badRequest(
      "tipo inválido: debe ser TEMPERATURA, HUMEDAD o CO2"
    );
  }


  if (valor === null || valor === undefined) {
    throw AppError.badRequest("valor inválido: debe ser numérico");
  }

  const num = Number(valor);

  if (!Number.isFinite(num)) {
    throw AppError.badRequest("valor inválido: debe ser numérico");
  }

  if (typeof timestamp !== "string") {
    throw AppError.badRequest("timestamp inválido: debe ser string");
  }

  return { id, tipo, valor: num, timestamp };
}

module.exports = { validateLecturaPayload, TIPOS_VALIDOS };
