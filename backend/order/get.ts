import { api, APIError } from "encore.dev/api";
import db from "../db";

interface OrderItem {
  productId: number;
  productName: string;
  quantity: number;
  price: number;
  discount: number;
}

interface ShippingAddress {
  name: string;
  address: string;
  city: string;
  postalCode: string;
  phone: string;
}

interface Order {
  id: number;
  userId: string;
  items: OrderItem[];
  totalPrice: number;
  status: string;
  shippingAddress: ShippingAddress;
  createdAt: Date;
}

interface GetOrderRequest {
  id: number;
}

// Retrieves a single order by ID.
export const get = api<GetOrderRequest, Order>(
  { expose: true, method: "GET", path: "/orders/detail/:id" },
  async ({ id }) => {
    const row = await db.queryRow<any>`
      SELECT * FROM orders WHERE id = ${id}
    `;

    if (!row) {
      throw APIError.notFound("order not found");
    }

    return {
      id: row.id,
      userId: row.user_id,
      items: row.items,
      totalPrice: row.total_price,
      status: row.status,
      shippingAddress: row.shipping_address,
      createdAt: new Date(row.created_at),
    };
  }
);
