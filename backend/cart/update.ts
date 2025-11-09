import { api, APIError } from "encore.dev/api";
import { getAuthData } from "~encore/auth";
import db from "../db";

interface UpdateCartRequest {
  id: number;
  quantity: number;
}

interface UpdateCartResponse {
  success: boolean;
}

// Updates the quantity of a cart item.
export const update = api<UpdateCartRequest, UpdateCartResponse>(
  { auth: true, expose: true, method: "PUT", path: "/cart/:id" },
  async ({ id, quantity }) => {
    if (quantity <= 0) {
      await db.exec`DELETE FROM cart_items WHERE id = ${id}`;
    } else {
      const result = await db.queryRow<any>`
        UPDATE cart_items 
        SET quantity = ${quantity}
        WHERE id = ${id}
        RETURNING id
      `;

      if (!result) {
        throw APIError.notFound("cart item not found");
      }
    }

    return { success: true };
  }
);
