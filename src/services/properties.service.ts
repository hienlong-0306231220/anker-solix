import { CONST_APIS } from "@/constants/apis.constant";
import { CONST_METHODS } from "@/constants/methods.constant";
import { brand } from "@/constants/values.constant";
import { fetcher } from "@/helpers/fetcher.helper";
import { IResponseProperty } from "@/interfaces/model/IProperty.interface";

export function getProperties(slug: string) {
  return fetcher<IResponseProperty>(
    `${CONST_APIS.FEATURES.MODEL.PROPERTIES}/${brand}/${slug}`,
    {
      method: CONST_METHODS.GET,
    },
  );
}
