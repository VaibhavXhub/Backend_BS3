import { productSchema } from "../../models/product.schema.js";

export type storedProduct = productSchema

export type createProductInput = Omit <storedProduct , "createdAt" | "updatedAt">

export type ProductPatch = Partial<Omit <storedProduct , "createdAt" | "updatedAt" >>