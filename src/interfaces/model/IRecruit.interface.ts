import { IResponse } from "@/interfaces/common/IResponse.interfaces";

export interface IRecruitBase {
    id: number;
    title: string;
    slug: string;
    salary: string;
    address: string;
    experience: string;
    expirationDate: string;
    position: string;
    quantity: number;
    form: string;
    degree: string;
    picture: string;
    status: boolean;
    linkForm: string;
    createdAt: string;
    updatedAt: string;
}

export interface IRecruitDetail extends IRecruitBase {
    description: string;
}

export interface IRecruitMeta {
    currentPage: number;
    lastPage: number;
    total: number;
    perPage: number;
}

export interface IRecruitData {
    items: IRecruitBase[];
    meta: IRecruitMeta;
}

export interface IRecruitFilter {
    search?: string;
    page?: number;
}

export interface IRecruitApplyPayload {
    recruitmentId: number;
    cv: File;
    information: File;
    fullName: string;
    email: string;
    numberPhone: string;
    description: string;
}

export type IRecruitResponse = IResponse<IRecruitData>;
export type IRecruitDetailResponse = IResponse<IRecruitDetail>;
export type IResponseRelatedRecruit = IResponse<IRecruitBase[]>;