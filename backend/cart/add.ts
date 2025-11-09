import { api } from "encore.dev/api";
import { getAuthData } from "~encore/auth";
import db from "../db";

interface AddToCartRequest {
  productId: number;
  quantity: number;
}

interface CartItem {
  id: number;
  userId: string;
  productId: number;
  quantity: number;
}

// Adds an item to the user's cart.
export const add = api<AddToCartRequest, CartItem>(
  { auth: true, expose: true, method: "POST", path: "/cart" },
  async (req) => {
    const auth = getAuthData()!;
    const userId = auth.userID;
    
    const existing = await db.queryRow<any>`
      SELECT * FROM cart_items 
      WHERE user_id = ${userId} AND product_id = ${req.productId}
    `;

    if (existing) {
      const updated = await db.queryRow<any>`
        UPDATE cart_items 
        SET quantity = quantity + ${req.quantity}
        WHERE id = ${existing.id}
        RETURNING *
      `;

      return {
        id: updated.id,
        userId: updated.user_id,
        productId: updated.product_id,
        quantity: updated.quantity,
      };
    }

    const row = await db.queryRow<any>`
      INSERT INTO cart_items (user_id, product_id, quantity)
      VALUES (${userId}, ${req.productId}, ${req.quantity})
      RETURNING *
    `;

    return {
      id: row.id,
      userId: row.user_id,
      productId: row.product_id,
      quantity: row.quantity,
    };
  }
);
