import { api, APIError } from "encore.dev/api";
import db from "../db";
import type { Product } from "./list";

interface UpdateProductRequest {
  id: number;
  name?: string;
  price?: number;
  discount?: number;
  stock?: number;
  description?: string;
  isNew?: boolean;
  isBestseller?: boolean;
}

// Updates an existing product (admin only).
export const update = api<UpdateProductRequest, Product>(
  { expose: true, method: "PUT", path: "/admin/products/:id" },
  async (req) => {
    const updates: string[] = [];
    const params: any[] = [];
    let paramIndex = 1;

    if (req.name !== undefined) {
      updates.push(`name = $${paramIndex}`);
      params.push(req.name);
      paramIndex++;
    }

    if (req.price !== undefined) {
      updates.push(`price = $${paramIndex}`);
      params.push(req.price);
      paramIndex++;
    }

    if (req.discount !== undefined) {
      updates.push(`discount = $${paramIndex}`);
      params.push(req.discount);
      paramIndex++;
    }

    if (req.stock !== undefined) {
      updates.push(`stock = $${paramIndex}`);
      params.push(req.stock);
      paramIndex++;
    }

    if (req.description !== undefined) {
      updates.push(`description = $${paramIndex}`);
      params.push(req.description);
      paramIndex++;
    }

    if (req.isNew !== undefined) {
      updates.push(`is_new = $${paramIndex}`);
      params.push(req.isNew);
      paramIndex++;
    }

    if (req.isBestseller !== undefined) {
      updates.push(`is_bestseller = $${paramIndex}`);
      params.push(req.isBestseller);
      paramIndex++;
    }

    if (updates.length === 0) {
      throw APIError.invalidArgument("no fields to update");
    }

    params.push(req.id);
    const query = `
      UPDATE products 
      SET ${updates.join(", ")} 
      WHERE id = $${paramIndex}
      RETURNING *
    `;

    const row = await db.rawQueryRow<any>(query, ...params);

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
