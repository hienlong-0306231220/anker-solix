import { CONST_APIS, CONST_APIS_COMMON } from "@/constants/apis.constant";
import { CONST_METHODS } from "@/constants/methods.constant";
import { fetcher } from "@/helpers/fetcher.helper";
import { brand } from "@/constants/values.constant";
import { IFooterResponse } from "@/interfaces/model/IFooter.interface";

export const getFooter = async () => {
    return fetcher<IFooterResponse>(
        `${CONST_APIS.FEATURES.MODEL.LAYOUT}/${CONST_APIS_COMMON.GET_FOOTER}/${brand}`,
        {
            method: CONST_METHODS.GET,
        }
    );
}