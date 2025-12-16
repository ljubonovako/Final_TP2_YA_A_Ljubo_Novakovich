function notFoundHandler(req, res) {
  res.status(404).json({ errorMsg: "Ruta no encontrada" });
}


function errorHandler(err, req, res, next) {

  console.error(err);

  if (err && err.isAppError) {
    return res.status(err.statusCode).json({ errorMsg: err.message });
  }

  return res.status(500).json({ errorMsg: "Error interno del servidor" });
}

module.exports = { errorHandler, notFoundHandler };
