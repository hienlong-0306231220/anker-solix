import { CONST_APIS, CONST_APIS_COMMON } from "@/constants/apis.constant";
import { CONST_METHODS } from "@/constants/methods.constant";
import { fetcher } from "@/helpers/fetcher.helper";
import {
  IResponsePromotion,
  IResponsePromotionMeta,
  IResponsePromotionSchema,
  IResponsePromotions,
} from "@/interfaces/model/IPromotion.interface";
import { brand } from "@/constants/values.constant";

/**
 * Get paginated list of promotions
 * - Endpoint: /promotion/[brand]/get-all?page=[page]
 */
export const getPromotionList = async (
  page: number = 1
): Promise<IResponsePromotions> => {
  return fetcher(
    `${CONST_APIS.FEATURES.MODEL.PROMOTION}/${brand}/${CONST_APIS_COMMON.GET_ALL}?page=${page}`,
    {
      method: CONST_METHODS.GET,
    }
  );
};

/**
 * Get promotion detail by slug
 * - Endpoint: /promotion/[brand]/[slug]
 */
export const getPromotionDetail = async (
  slug: string
): Promise<IResponsePromotion> => {
  return fetcher(`${CONST_APIS.FEATURES.MODEL.PROMOTION}/${brand}/${slug}`, {
    method: CONST_METHODS.GET,
  });
};

/**
 * Get promotion meta by slug
 * - Endpoint: /promotion/meta/[brand]/[slug]
 */
export const getPromotionMeta = async (
  slug: string
): Promise<IResponsePromotionMeta> => {
  return fetcher(
    `${CONST_APIS.FEATURES.MODEL.PROMOTION}/${CONST_APIS_COMMON.META}/${brand}/${slug}`,
    {
      method: CONST_METHODS.GET,
    }
  );
};

/**
 * Get promotion schema by slug
 * - Endpoint: /promotion/schema/[brand]/[slug]
 */
export const getPromotionSchema = async (
  slug: string
): Promise<IResponsePromotionSchema> => {
  return fetcher(
    `${CONST_APIS.FEATURES.MODEL.PROMOTION}/${CONST_APIS_COMMON.SCHEMA}/${brand}/${slug}`,
    {
      method: CONST_METHODS.GET,
    }
  );
};
