import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number): string {
  return `₹${price.toLocaleString("en-IN")}`;
}

export function calculateDiscount(price: number, discount: number): number {
  return price - (price * discount) / 100;
}

export function calculateSubtotal(
  items: Array<{ price: number; discount: number; quantity: number }>
): number {
  return items.reduce((sum, item) => {
    const itemPrice = calculateDiscount(item.price, item.discount);
    return sum + itemPrice * item.quantity;
  }, 0);
}

export function calculateTax(subtotal: number): number {
  return subtotal * 0.05;
}

export function calculateShipping(subtotal: number): number {
  return subtotal > 2000 ? 0 : 100;
}

export function calculateTotal(subtotal: number): number {
  return subtotal + calculateTax(subtotal) + calculateShipping(subtotal);
}
