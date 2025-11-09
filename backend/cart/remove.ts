import { api } from "encore.dev/api";
import { getAuthData } from "~encore/auth";
import db from "../db";

interface RemoveFromCartRequest {
  id: number;
}

interface RemoveFromCartResponse {
  success: boolean;
}

// Removes an item from the cart.
export const remove = api<RemoveFromCartRequest, RemoveFromCartResponse>(
  { auth: true, expose: true, method: "DELETE", path: "/cart/:id" },
  async ({ id }) => {
    await db.exec`DELETE FROM cart_items WHERE id = ${id}`;
    return { success: true };
  }
);
