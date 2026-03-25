import { CONST_APIS, CONST_APIS_COMMON } from "@/constants/apis.constant";
import { brand } from "@/constants/values.constant";
import { CONST_METHODS } from "@/constants/methods.constant";
import { fetcher } from "@/helpers/fetcher.helper";
import { IContactPayload, IContactResponse } from "@/interfaces/model/IContact.interface";

export const postContactService = async (payload: IContactPayload) => {
    const formData = new FormData();
    formData.append("name", payload.name);
    formData.append("email", payload.email);
    formData.append("phone", payload.phone);
    formData.append("content", payload.content);
    formData.append("brand", payload.brand);
    return fetcher(
        `${CONST_APIS.FEATURES.MODEL.CONTACT}/${CONST_APIS_COMMON.SEND_CONTACT}`,
        {
            method: CONST_METHODS.POST,
            body: formData,
        },
    );
};

export const getContactService = async () => {
    return fetcher<IContactResponse>(
        `${CONST_APIS.FEATURES.MODEL.CONTACT}?brand=${brand}`,
        {
            method: CONST_METHODS.GET,
        },
    );
};