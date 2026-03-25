import {
  IOptionSelect,
  IProductBase,
} from "@/interfaces/model/IProduct.interface";
import { IResponse } from "@/interfaces/common/IResponse.interfaces";

export interface ICartProduct extends Pick<
  IProductBase,
  "id" | "name" | "picture" | "priceBase" | "marketPrice"
> {
  productId: number;
  slug: string;
  quantity: number;
  selectedOptions: IOptionSelect[];
  totalPrice: number;
}

export interface ICart {
  userId?: number;
  items: ICartProduct[];
  totalItems: number;
  totalAmount: number;
}

export type IAddCartResponse = IResponse<ICartProduct[]>;

export type IResponseCart = IResponse<ICart>;

export interface IAddCart {
  brand: string;
  productId: number;
  quantity: number;
  slug: string;
  option: IOptionSelect[];
}

export type IUpdateCartResponse = IResponse<ICartProduct[], ICartError[]>;

export interface IDeleteCart {
  cartId: number;
  brand: string;
}

export interface IDeleteCartResponse {
  status: boolean;
  error_code: number;
  message: string;
  deleted: number;
  ids: number[];
  errors?: ICartError[];
}
export interface IUpdateCart {
  cartId: number;
  brand: string;
  quantity: number;
}
export interface IUpdateCartRequest {
  items: IUpdateCart[];
}
export interface ICartError {
  cartId: number | null;
  brand: string | null;
  message: string;
}
export interface IDeleteCartRequest {
  items: IDeleteCart[];
}
