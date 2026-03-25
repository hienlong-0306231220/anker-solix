import { IResponse } from "@/interfaces/common/IResponse.interfaces";
import { IProductBase } from "@/interfaces/model/IProduct.interface";



export function getValidData<T>(res?: IResponse<T>): T | null {
  return res?.status && res?.error_code === 200 && res?.data ? res.data : null;
}




export function getPrice(product: IProductBase, valueCoupon?: number): string {
  if (!product.stock) return "Liên hệ";

  const basePrice = product.priceBase ?? 0;

  // nếu valueCoupon undefined thì coi như = 0
  const finalPrice = Math.max(0, basePrice - (valueCoupon ?? 0));

  return formatPrice(finalPrice);
}

/**
 * ✅ Chỉ coi marketPrice hợp lệ để hiển thị khi:
 * - marketPrice > 0
 * - marketPrice > priceBase
 */
export function checkMarketPrice(
  priceBase: number,
  marketPrice?: number,
): boolean {
  return (
    typeof marketPrice === "number" &&
    marketPrice > 0 &&
    marketPrice > (priceBase ?? 0)
  );
}

export function getMarketPrice(product: IProductBase): string | null {
  if (!product.stock) return null;

  const priceBase = product.priceBase ?? 0;
  const marketPrice = product.marketPrice ?? 0;

  return checkMarketPrice(priceBase, marketPrice)
    ? formatPrice(marketPrice)
    : null;
}

/**
 * ✅ % giảm chỉ tính khi marketPrice (giá thị trường) > priceBase (giá bán)
 * ví dụ: priceBase=10, marketPrice=12 => giảm ~17%
 */
export function calcDiscountPercentage(
  priceBase: number,
  marketPrice: number,
): number {
  if (marketPrice <= 0 || marketPrice <= priceBase) return 0;
  return Math.round(((marketPrice - priceBase) / marketPrice) * 100);
}

export function formatPrice(
  amount: number | string | null | undefined,
): string {
  if (amount == null) return "Liên hệ";

  const num =
    typeof amount === "string"
      ? Number(amount.replace(/[^\d.-]/g, ""))
      : amount;

  if (isNaN(num) || num <= 0) return "Liên hệ";
  return vnFormatter.format(num);
}

const vnFormatter = new Intl.NumberFormat("vi-VN", {
  style: "currency",
  currency: "VND",
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});


export const getInitials = (name: string) => {
  if (!name) return "U";

  const words = name
    .trim()
    .split(/\s+/) // loại bỏ khoảng trắng thừa
    .filter(Boolean);

  if (words.length === 1) {
    return words[0].charAt(0).toUpperCase();
  }

  const lastTwoWords = words.slice(-2);

  return lastTwoWords
    .map(word => word.charAt(0).toUpperCase())
    .join("");
};
