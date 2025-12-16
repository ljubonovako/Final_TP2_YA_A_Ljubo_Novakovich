function requireJsonContentType(req, res, next) {
  const methodHasBody = ["POST", "PUT", "PATCH"].includes(req.method);
  if (!methodHasBody) return next();

  const contentType = req.headers["content-type"] || "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return res.status(415).json({ errorMsg: "Content-Type debe ser application/json" });
  }
  return next();
}

module.exports = { requireJsonContentType };
