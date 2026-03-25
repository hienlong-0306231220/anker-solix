import { CONST_APIS, CONST_APIS_COMMON } from "@/constants/apis.constant";
import { CONST_METHODS } from "@/constants/methods.constant";
import { brand } from "@/constants/values.constant";
import { fetcher } from "@/helpers/fetcher.helper";
import {
  ICheckoutRequest,
  ICheckoutResponse,
  ICreateOrderRequest,
   IGetOrderResponse,
} from "@/interfaces/model/IOrder.interface";

export function createOrder(payload: ICreateOrderRequest) {
  return fetcher<IGetOrderResponse>(
    `${CONST_APIS.FEATURES.MODEL.ORDER}/${CONST_APIS_COMMON.SHOW_ORDER}`,
    {
      method: CONST_METHODS.POST,
      body: JSON.stringify(payload),
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
    }
  );
}

export function getOrder(id: string) {
  return fetcher<IGetOrderResponse>(
    `${CONST_APIS.FEATURES.MODEL.ORDER}/${CONST_APIS_COMMON.GET_ORDER}/${id}/${brand}`,
    {
      method: CONST_METHODS.GET,
    }
  );
}

export function checkoutOrder(payload: ICheckoutRequest, id: number) {
  return fetcher<ICheckoutResponse>(
    `${CONST_APIS.FEATURES.MODEL.ORDER}/${CONST_APIS_COMMON.CHECKOUT}/${id}`,
    {
      method: CONST_METHODS.POST,
      body: JSON.stringify(payload),
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
    }
  );
}