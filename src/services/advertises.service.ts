import { CONST_APIS } from "@/constants/apis.constant";
import { CONST_METHODS } from "@/constants/methods.constant";
import { brand } from "@/constants/values.constant";
import { fetcher } from "@/helpers/fetcher.helper";
import { IResponseAdvertise } from "@/interfaces/model/IAdvertise.interface";

export function getAdvertises() {
  return fetcher<IResponseAdvertise>(
    `${CONST_APIS.FEATURES.MODEL.ADVERTISE}?brand=${brand}`,
    {
      method: CONST_METHODS.GET,
    }
  );
}
