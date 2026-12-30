import { productModel } from "../models/product.schema.js";
import type {
  createProductInput,
  storedProduct,
} from "../types/product/product.types.js";

export async function getProductById(
  productId: string,
): Promise<storedProduct | null> {
  const product = await productModel.findById(productId);
  if (!product) {
    return null;
  }

  return product;
}
