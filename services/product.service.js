const Product = require("../entities/product.entity");
const ProductExistsError = require("../errors/ProductExistsError");
const ProductNotFoundError = require ("../errors/ProductNotFoundError");


class ProductService {
  constructor(productRepository) {
    this.productRepository = productRepository;
  }


  listAll() {
    return this.productRepository.findAll();
  }

  create(newProduct) {
    const existingProduct = this.productRepository.findByName(newProduct.name);

    if (existingProduct) {
      throw new ProductExistsError();
    }

    const productEntity = new Product(newProduct);

    return this.productRepository.create(productEntity);
  }

  update(id, newProduct) {
    const existingProduct = this.productRepository.findById(id);

    if (!existingProduct) {
      throw new ProductNotFoundError();
    }

    newProduct.id = id;
    const productEntity = new Product(newProduct);

    return this.productRepository.update(productEntity, id);
  }


  delete(id) {
    this.findById(id);

    this.productRepository.delete(id);

    return;
  }

  findById(id) {
    const existingProduct = this.productRepository.findById(id);

    if (!existingProduct) {
      throw new Error("Produto não existe");
    }

    return existingProduct;
  }

  // update(id, values) {
  //   const existingProduct;
  // }
}

module.exports = ProductService;
