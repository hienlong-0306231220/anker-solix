import { CONST_APIS, CONST_APIS_COMMON } from "@/constants/apis.constant";
import { CONST_METHODS } from "@/constants/methods.constant";
import { fetcher } from "@/helpers/fetcher.helper";
import { IResponseBrandList, IResponseCategoryList } from "@/interfaces/model/IBrand.interface";

export const getBrand = async (): Promise<IResponseBrandList> => {
    return fetcher(
        `${CONST_APIS.FEATURES.MODEL.PRODUCT}/${CONST_APIS_COMMON.BRAND}`,
        {
            method: CONST_METHODS.GET,
        }
    );
};
export const getCategory = async (brand: string): Promise<IResponseCategoryList> => {
    return fetcher(
        `${CONST_APIS.FEATURES.MODEL.PRODUCT}/${CONST_APIS_COMMON.GET_CATEGORIES}?brand=${brand}`,
        {
            method: CONST_METHODS.GET,
        }
    );
};