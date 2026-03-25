import { CONST_APIS, CONST_APIS_COMMON } from "@/constants/apis.constant";
import { CONST_METHODS } from "@/constants/methods.constant";
import { brand } from "@/constants/values.constant";
import { fetcher } from "@/helpers/fetcher.helper";
import { IResponseReview } from "@/interfaces/model/IReview.interface";

export const getListReview = async (): Promise<IResponseReview> => {
    return fetcher(
        `${CONST_APIS.FEATURES.MODEL.PRODUCT_REVIEWS}/${CONST_APIS_COMMON.GET_ALL}/${brand}`,
        {
            method: CONST_METHODS.GET,
        }
    );
};