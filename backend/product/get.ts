import { api, APIError } from "encore.dev/api";
import db from "../db";
import type { Product } from "./list";

interface GetProductRequest {
  id: number;
}

// Retrieves a single product by ID.
export const get = api<GetProductRequest, Product>(
  { expose: true, method: "GET", path: "/products/:id" },
  async ({ id }) => {
    const row = await db.queryRow<any>`
      SELECT * FROM products WHERE id = ${id}
    `;

    if (!row) {
      throw APIError.notFound("product not found");
    }

    return {
      id: row.id,
      name: row.name,
      gender: row.gender,
      category: row.category,
      subCategory: row.sub_category,
      price: row.price,
      discount: row.discount || 0,
      image: row.image,
      description: row.description,
      stock: row.stock,
      isNew: row.is_new,
      isBestseller: row.is_bestseller,
      createdAt: new Date(row.created_at),
    };
  }
);
