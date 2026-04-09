import InMemoryProductRepository from "../repositories/InMemoryProductRepository.js";
import CreateProduct         from "../../application/usecases/CreateProduct.js";
import GetAllProducts        from "../../application/usecases/GetAllProducts.js";
import GetProductBySku       from "../../application/usecases/GetProductBySku.js";
import DeleteProduct         from "../../application/usecases/DeleteProduct.js";

const repository = new InMemoryProductRepository();

export const createProduct   = new CreateProduct(repository);
export const getAllProducts   = new GetAllProducts(repository);
export const getProductBySku = new GetProductBySku(repository);
export const deleteProduct   = new DeleteProduct(repository);