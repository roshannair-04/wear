import { api } from "encore.dev/api";
import db from "../db";
import type { Product } from "./list";

interface CreateProductRequest {
  name: string;
  gender: string;
  category: string;
  subCategory: string;
  price: number;
  discount?: number;
  image: string;
  description: string;
  stock: number;
  isNew?: boolean;
  isBestseller?: boolean;
}

// Creates a new product (admin only).
export const create = api<CreateProductRequest, Product>(
  { expose: true, method: "POST", path: "/admin/products" },
  async (req) => {
    const row = await db.queryRow<any>`
      INSERT INTO products (
        name, gender, category, sub_category, price, discount, 
        image, description, stock, is_new, is_bestseller
      ) VALUES (
        ${req.name}, ${req.gender}, ${req.category}, ${req.subCategory},
        ${req.price}, ${req.discount || 0}, ${req.image}, ${req.description},
        ${req.stock}, ${req.isNew || false}, ${req.isBestseller || false}
      )
      RETURNING *
    `;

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
