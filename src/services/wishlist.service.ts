import { CONST_APIS, CONST_APIS_COMMON } from "@/constants/apis.constant";
import { CONST_METHODS } from "@/constants/methods.constant";
import { brand } from "@/constants/values.constant";
import { fetcher } from "@/helpers/fetcher.helper";
import {
  IResponseFavoriteProducts,
  IResponseToggleFavorite,
} from "@/interfaces/model/IProduct.interface";

export function getAllWishlist(page: number = 1) {
  const query = page > 1 ? `?page=${page}` : "";

  return fetcher<IResponseFavoriteProducts>(
    `${CONST_APIS.FEATURES.MODEL.WISHLIST}/${brand}/${CONST_APIS_COMMON.GET_ALL}${query}`,
    {
      method: CONST_METHODS.GET,
    },
  );
}

export function toggleWishlist(slug: string) {
  return fetcher<IResponseToggleFavorite>(
    `${CONST_APIS.FEATURES.MODEL.WISHLIST}/${brand}/${slug}`,
    {
      method: CONST_METHODS.GET,
    },
  );
}
