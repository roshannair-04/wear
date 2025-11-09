import { api } from "encore.dev/api";
import db from "../db";

export interface Product {
  id: number;
  name: string;
  gender: string;
  category: string;
  subCategory: string;
  price: number;
  discount: number;
  image: string;
  description: string;
  stock: number;
  isNew: boolean;
  isBestseller: boolean;
  createdAt: Date;
}

interface ListProductsRequest {
  gender?: string;
  category?: string;
  subCategory?: string;
  isNew?: boolean;
  isBestseller?: boolean;
  limit?: number;
}

interface ListProductsResponse {
  products: Product[];
}

// Lists products with optional filters.
export const list = api<ListProductsRequest, ListProductsResponse>(
  { expose: true, method: "GET", path: "/products" },
  async (req) => {
    let query = "SELECT * FROM products WHERE 1=1";
    const params: any[] = [];
    let paramIndex = 1;

    if (req.gender) {
      query += ` AND gender = $${paramIndex}`;
      params.push(req.gender);
      paramIndex++;
    }

    if (req.category) {
      query += ` AND category = $${paramIndex}`;
      params.push(req.category);
      paramIndex++;
    }

    if (req.subCategory) {
      query += ` AND sub_category = $${paramIndex}`;
      params.push(req.subCategory);
      paramIndex++;
    }

    if (req.isNew !== undefined) {
      query += ` AND is_new = $${paramIndex}`;
      params.push(req.isNew);
      paramIndex++;
    }

    if (req.isBestseller !== undefined) {
      query += ` AND is_bestseller = $${paramIndex}`;
      params.push(req.isBestseller);
      paramIndex++;
    }

    query += " ORDER BY created_at DESC";

    if (req.limit) {
      query += ` LIMIT $${paramIndex}`;
      params.push(req.limit);
    }

    const rows = await db.rawQueryAll<any>(query, ...params);

    const products: Product[] = rows.map((row) => ({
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
    }));

    return { products };
  }
);
