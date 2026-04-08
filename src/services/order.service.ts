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

export async function checkoutOrder(payload: ICheckoutRequest, id: number) {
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

  // // 1. Do API QR code đang ở IP khác nên phải dùng fetch trực tiếp (API ở Khang)
  // const QR_API_URL = `http://192.168.20.25:8000/api/member/order/checkout/${id}`;
  
  // // 2. Sử dụng fetch trực tiếp de test
  // const token = localStorage.getItem("token");
  // const response = await fetch(QR_API_URL, {
  //   method: CONST_METHODS.POST,
  //   body: JSON.stringify(payload),
  //   headers: {
  //     "Content-Type": "application/json",
  //     "Accept": "application/json",
  //     ...(token ? { Authorization: `Bearer ${token}` } : {}),
  //   },
  // });
  // if (!response.ok) {
  //   throw new Error(`HTTP error! status: ${response.status}`);
  // }
  // return await response.json() as ICheckoutResponse;
}