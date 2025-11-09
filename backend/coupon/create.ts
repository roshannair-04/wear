import { api } from "encore.dev/api";
import db from "../db";

interface CreateCouponRequest {
  code: string;
  discount: number;
  applicableTo: string;
  expiry: Date;
}

interface Coupon {
  id: number;
  code: string;
  discount: number;
  applicableTo: string;
  expiry: Date;
}

// Creates a new coupon (admin only).
export const create = api<CreateCouponRequest, Coupon>(
  { expose: true, method: "POST", path: "/admin/coupons" },
  async (req) => {
    const row = await db.queryRow<any>`
      INSERT INTO coupons (code, discount, applicable_to, expiry)
      VALUES (${req.code}, ${req.discount}, ${req.applicableTo}, ${req.expiry})
      RETURNING *
    `;

    return {
      id: row.id,
      code: row.code,
      discount: row.discount,
      applicableTo: row.applicable_to,
      expiry: new Date(row.expiry),
    };
  }
);
