class AppError extends Error {
  constructor(message, statusCode) {
    super(message);
    this.name = "AppError";
    this.statusCode = statusCode;
    this.isAppError = true;
  }

  static badRequest(message) {
    return new AppError(message, 400);
  }
}

module.exports = { AppError };
