import { CONST_APIS, CONST_APIS_COMMON } from "@/constants/apis.constant";
import { CONST_METHODS } from "@/constants/methods.constant";
import { fetcher } from "@/helpers/fetcher.helper";
import { IRecruitResponse, IRecruitFilter, IRecruitDetailResponse, IResponseRelatedRecruit, IRecruitApplyPayload } from "@/interfaces/model/IRecruit.interface";

export const getAllRecruitments = async (params: IRecruitFilter) => {
    const queryParams = new URLSearchParams();

    if (params.search?.trim()) {
        queryParams.append("search", params.search.trim());
    }
    if (params.page && params.page > 1) {
        queryParams.append("page", params.page.toString());
    }

    return fetcher<IRecruitResponse>(
        `${CONST_APIS.FEATURES.MODEL.RECRUITMENT}/${CONST_APIS_COMMON.GET_ALL}?${queryParams.toString()}`,
        {
            method: CONST_METHODS.GET,
        },
    );
}

export const getRecruitDetail = async (slug: string) => {
    return fetcher<IRecruitDetailResponse>(
        `${CONST_APIS.FEATURES.MODEL.RECRUITMENT}/${slug}`,
        {
            method: CONST_METHODS.GET,
        },
    );
}

export const getRelatedRecruits = async (slug: string) => {
    return fetcher<IResponseRelatedRecruit>(
        `${CONST_APIS.FEATURES.MODEL.RECRUITMENT}/${CONST_APIS_COMMON.GET_RELATED}/${slug}`,
        {
            method: CONST_METHODS.GET,
        },
    );
}

export const postApplyRecruitment = async (payload: IRecruitApplyPayload) => {
    const formData = new FormData();
    formData.append("recruitmentId", payload.recruitmentId.toString());
    formData.append("cv", payload.cv);
    formData.append("information", payload.information);
    formData.append("fullName", payload.fullName);
    formData.append("email", payload.email);
    formData.append("numberPhone", payload.numberPhone);
    formData.append("description", payload.description);

    return fetcher(
        `${CONST_APIS.FEATURES.MODEL.RECRUITMENT}/${CONST_APIS_COMMON.SUBMIT}`,
        {
            method: CONST_METHODS.POST,
            body: formData,
        },
    );
}
