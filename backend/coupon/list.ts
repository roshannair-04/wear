import { api } from "encore.dev/api";
import db from "../db";

interface Coupon {
  id: number;
  code: string;
  discount: number;
  applicableTo: string;
  expiry: Date;
}

interface ListCouponsResponse {
  coupons: Coupon[];
}

// Lists all active coupons.
export const list = api<void, ListCouponsResponse>(
  { expose: true, method: "GET", path: "/coupons" },
  async () => {
    const rows = await db.queryAll<any>`
      SELECT * FROM coupons WHERE expiry > NOW()
      ORDER BY expiry ASC
    `;

    const coupons: Coupon[] = rows.map((row) => ({
      id: row.id,
      code: row.code,
      discount: row.discount,
      applicableTo: row.applicable_to,
      expiry: new Date(row.expiry),
    }));

    return { coupons };
  }
);
