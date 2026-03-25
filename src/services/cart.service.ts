import { CONST_APIS, CONST_APIS_COMMON } from "@/constants/apis.constant";
import { CONST_METHODS } from "@/constants/methods.constant";
import { brand } from "@/constants/values.constant";
import { fetcher } from "@/helpers/fetcher.helper";
import {
  IAddCart,
  IAddCartResponse,
  IDeleteCartRequest,
  IDeleteCartResponse,
  IResponseCart,
  IUpdateCartRequest,
  IUpdateCartResponse,
} from "@/interfaces/model/ICart.interface";

export function getAllCart() {
  return fetcher<IResponseCart>(
    `${CONST_APIS.FEATURES.MODEL.CART}/${CONST_APIS_COMMON.GET_ALL}/${brand}`,
    {
      method: CONST_METHODS.GET,
    },
  );
}

export function createCart(payload: IAddCart[]) {
  return fetcher<IAddCartResponse>(
    `${CONST_APIS.FEATURES.MODEL.CART}/${CONST_APIS_COMMON.ADD_CART}`,
    {
      method: CONST_METHODS.POST,
      body: JSON.stringify(payload),
    
    },
  );
}

export function updateCart(payload: IUpdateCartRequest) {
  return fetcher<IUpdateCartResponse>(
    `${CONST_APIS.FEATURES.MODEL.CART}/${CONST_APIS_COMMON.UPDATE_CART}`,
    {
      method: CONST_METHODS.POST,
      body: JSON.stringify(payload),
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
    },
  );
}

export function removeCart(payload: IDeleteCartRequest) {
  return fetcher<IDeleteCartResponse>(
    `${CONST_APIS.FEATURES.MODEL.CART}/${CONST_APIS_COMMON.DELETE_CART}`,
    {
      method: CONST_METHODS.POST,
      body: JSON.stringify(payload),
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
    },
  );
}
