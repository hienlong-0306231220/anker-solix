import { IResponse } from "@/interfaces/common/IResponse.interfaces";
import { ICartProduct } from "@/interfaces/model/ICart.interface";
import { IOptionSelect, IProductBase } from "@/interfaces/model/IProduct.interface";

export interface IOrderItem {
  cartId: number;
  productId: number;
  quantity: number;
  selectedOptions: IOptionSelect[];
}

export interface IOrder {
  id: number;
  userId?: number;
  items: ICartProduct[];
  total: number;
}

export interface ICreateOrderRequest {
  brand: string;
  items: IOrderItem[];
}

export interface ICheckoutRequest {
  orderId: number;
  amount: number;
  brand: string;
  shippingAddress: string;
  deliveryMethod: string;
  paymentMethod: "cod" | "Qr";
  email: string;
  phone: string;
  fullName: string;
  note?: string;
}

type OrderProductBase = Pick<
  IProductBase,
  "name" | "priceBase" | "picture"
>;

export interface IOrderProduct extends OrderProductBase {
  productId: number;
  brand: string;
  slug: string;
  price: number;
  total: number;
  quantity: number;
  options: string;
  selectedOptions: IOptionSelect[];
}
export interface IGetOrder {
  items: IOrderProduct[];
  orderId: number;
  total: number;
};


export interface IQrPaymentData {
  qr_url: string;
  orderCode?: string;
  order_status?: string;
  expired_at?: string;
  bankName?: string;
  accountNumber?: string;
  accountName?: string;
  amount?: number;
  description?: string;
}

export type IGetOrderResponse = IResponse<IGetOrder>;
export type ICreateOrderResponse = IResponse<IOrder>;

export type ICheckoutResponse = IResponse<{
  order_code?: string;
  orderCode?: string;
  code?: string | number;
}> & {
  qr_url?: string;
  order_code?: string;
  orderCode?: string;
  code?: string | number;
  order_status?: string;
  expired_at?: string;
};
