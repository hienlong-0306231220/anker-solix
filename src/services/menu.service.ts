import { CONST_APIS, CONST_APIS_COMMON } from "@/constants/apis.constant";
import { CONST_METHODS } from "@/constants/methods.constant";
import { brand } from "@/constants/values.constant";
import { fetcher } from "@/helpers/fetcher.helper";
import { IResponseMenu } from "@/interfaces/model/IMenu.interface";

export const getMenu = async (): Promise<IResponseMenu> => {
    return fetcher(
        `${CONST_APIS.FEATURES.MODEL.MENU}/${CONST_APIS_COMMON.GET_ALL}?brand=${brand}`,
        {
            method: CONST_METHODS.GET,
        }
    );
};
