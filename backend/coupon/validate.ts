import { api, APIError } from "encore.dev/api";
import db from "../db";

interface ValidateCouponRequest {
  code: string;
  category: string;
}

interface CouponDetails {
  code: string;
  discount: number;
  applicableTo: string;
}

// Validates a coupon code for a specific category.
export const validate = api<ValidateCouponRequest, CouponDetails>(
  { expose: true, method: "POST", path: "/coupon/validate" },
  async ({ code, category }) => {
    const coupon = await db.queryRow<any>`
      SELECT * FROM coupons 
      WHERE code = ${code} AND expiry > NOW()
    `;

    if (!coupon) {
      throw APIError.notFound("invalid or expired coupon");
    }

    if (coupon.applicable_to !== category) {
      throw APIError.invalidArgument(
        `coupon only applicable to ${coupon.applicable_to}`
      );
    }

    return {
      code: coupon.code,
      discount: coupon.discount,
      applicableTo: coupon.applicable_to,
    };
  }
);
