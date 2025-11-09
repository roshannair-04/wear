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

interface CreateOrderRequest {
  items: OrderItem[];
  totalPrice: number;
  shippingAddress: ShippingAddress;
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

// Creates a new order and clears the user's cart.
export const create = api<CreateOrderRequest, Order>(
  { auth: true, expose: true, method: "POST", path: "/orders" },
  async (req) => {
    const auth = getAuthData()!;
    const userId = auth.userID;
    
    const row = await db.queryRow<any>`
      INSERT INTO orders (user_id, items, total_price, shipping_address)
      VALUES (
        ${userId}, 
        ${JSON.stringify(req.items)}, 
        ${req.totalPrice},
        ${JSON.stringify(req.shippingAddress)}
      )
      RETURNING *
    `;

    await db.exec`DELETE FROM cart_items WHERE user_id = ${userId}`;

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
