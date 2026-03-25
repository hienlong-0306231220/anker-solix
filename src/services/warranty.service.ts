import { CONST_APIS, CONST_APIS_COMMON } from "@/constants/apis.constant";
import { brand } from "@/constants/values.constant";
import { CONST_METHODS } from "@/constants/methods.constant";
import { fetcher } from "@/helpers/fetcher.helper";
import { ICheckWarrantyPayload, IResponseCheckWarranty } from "@/interfaces/model/ICheckWarranty.interface";

export const getWarrantyService = async (payload: ICheckWarrantyPayload) => {
    return fetcher<IResponseCheckWarranty>(
        `${CONST_APIS.FEATURES.MODEL.WARRANTY}/${CONST_APIS_COMMON.FIND_WARRANTY}?brand=${brand}&serial_number=${payload.serialNumber}`,
        {
            method: CONST_METHODS.GET,
        },
    );
};