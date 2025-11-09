import { api, APIError } from "encore.dev/api";
import db from "../db";

interface DeleteProductRequest {
  id: number;
}

interface DeleteProductResponse {
  success: boolean;
}

// Deletes a product (admin only).
export const deleteProduct = api<DeleteProductRequest, DeleteProductResponse>(
  { expose: true, method: "DELETE", path: "/admin/products/:id" },
  async ({ id }) => {
    const result = await db.exec`DELETE FROM products WHERE id = ${id}`;
    return { success: true };
  }
);
