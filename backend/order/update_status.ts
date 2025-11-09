import { api, APIError } from "encore.dev/api";
import db from "../db";

interface UpdateOrderStatusRequest {
  id: number;
  status: string;
}

interface UpdateOrderStatusResponse {
  success: boolean;
}

// Updates the status of an order (admin only).
export const updateStatus = api<UpdateOrderStatusRequest, UpdateOrderStatusResponse>(
  { expose: true, method: "PUT", path: "/admin/orders/:id/status" },
  async ({ id, status }) => {
    const result = await db.queryRow<any>`
      UPDATE orders 
      SET status = ${status}
      WHERE id = ${id}
      RETURNING id
    `;

    if (!result) {
      throw APIError.notFound("order not found");
    }

    return { success: true };
  }
);
