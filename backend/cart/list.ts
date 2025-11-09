import { api } from "encore.dev/api";
import { getAuthData } from "~encore/auth";
import db from "../db";

interface CartItemWithProduct {
  id: number;
  productId: number;
  productName: string;
  productImage: string;
  productPrice: number;
  productDiscount: number;
  productCategory: string;
  quantity: number;
}

interface ListCartResponse {
  items: CartItemWithProduct[];
}

// Lists all items in the user's cart.
export const list = api<void, ListCartResponse>(
  { auth: true, expose: true, method: "GET", path: "/cart" },
  async () => {
    const auth = getAuthData()!;
    const userId = auth.userID;
    const rows = await db.queryAll<any>`
      SELECT 
        c.id,
        c.product_id,
        c.quantity,
        p.name as product_name,
        p.image as product_image,
        p.price as product_price,
        p.discount as product_discount,
        p.category as product_category
      FROM cart_items c
      JOIN products p ON c.product_id = p.id
      WHERE c.user_id = ${userId}
      ORDER BY c.created_at DESC
    `;

    const items: CartItemWithProduct[] = rows.map((row) => ({
      id: row.id,
      productId: row.product_id,
      productName: row.product_name,
      productImage: row.product_image,
      productPrice: row.product_price,
      productDiscount: row.product_discount || 0,
      productCategory: row.product_category,
      quantity: row.quantity,
    }));

    return { items };
  }
);
