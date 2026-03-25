import { CONST_APIS, CONST_APIS_COMMON } from "@/constants/apis.constant";
import { CONST_METHODS } from "@/constants/methods.constant";
import { brand } from "@/constants/values.constant";
import { fetcher } from "@/helpers/fetcher.helper";
// Update imports to include the response types if not already imported or fully used
import { IResponsePolicy, IResponsePolicyDetail, IResponsePolicyMeta, IResponsePolicySchema } from "@/interfaces/model/IPolicy.interface";


export const getPolicy = async (): Promise<IResponsePolicy> => {
    return fetcher(
        `${CONST_APIS.FEATURES.MODEL.POLICY}/${CONST_APIS_COMMON.GET_ALL}`,
        {
            method: CONST_METHODS.GET,
        }
    );
}

export const getPolicyDetail = async (slug: string): Promise<IResponsePolicyDetail> => {
    return fetcher(
        `${CONST_APIS.FEATURES.MODEL.POLICY}/${slug}`,
        {
            method: CONST_METHODS.GET,
        }
    );
}

export const getMetaPolicy = async (slug: string): Promise<IResponsePolicyMeta> => {
    return fetcher(
        `${CONST_APIS.FEATURES.MODEL.POLICY}/${CONST_APIS_COMMON.META}/${brand}/${slug}`,
        {
            method: CONST_METHODS.GET,
        }
    );
}

export const getPolicySchema = async (slug: string): Promise<IResponsePolicySchema> => {
    return fetcher(
        `${CONST_APIS.FEATURES.MODEL.POLICY}/${CONST_APIS_COMMON.SCHEMA}/${brand}/${slug}`,
        {
            method: CONST_METHODS.GET,
        }
    );
}

