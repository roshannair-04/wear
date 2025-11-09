import { api } from "encore.dev/api";
import { getAuthData } from "~encore/auth";
import db from "../db";

interface ClearCartResponse {
  success: boolean;
}

// Clears all items from the user's cart.
export const clear = api<void, ClearCartResponse>(
  { auth: true, expose: true, method: "DELETE", path: "/cart/clear" },
  async () => {
    const auth = getAuthData()!;
    const userId = auth.userID;
    await db.exec`DELETE FROM cart_items WHERE user_id = ${userId}`;
    return { success: true };
  }
);
