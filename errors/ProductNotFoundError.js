const AppError = require("./AppError");

class ProductNotFoundError extends AppError {
  constructor() {
    super("O produto não foi encontrado no banco de dados", 400);
    this.name = "ProductNotFoundError";
  }
}

module.exports = ProductNotFoundError;
