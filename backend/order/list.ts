import { api } from "encore.dev/api";
import { getAuthData } from "~encore/auth";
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

interface ListOrdersResponse {
  orders: Order[];
}

// Lists all orders for a user.
export const list = api<void, ListOrdersResponse>(
  { auth: true, expose: true, method: "GET", path: "/orders" },
  async () => {
    const auth = getAuthData()!;
    const userId = auth.userID;
    const rows = await db.queryAll<any>`
      SELECT * FROM orders 
      WHERE user_id = ${userId}
      ORDER BY created_at DESC
    `;

    const orders: Order[] = rows.map((row) => ({
      id: row.id,
      userId: row.user_id,
      items: row.items,
      totalPrice: row.total_price,
      status: row.status,
      shippingAddress: row.shipping_address,
      createdAt: new Date(row.created_at),
    }));

    return { orders };
  }
);
