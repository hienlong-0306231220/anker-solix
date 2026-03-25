import { IResponse } from "@/interfaces/common/IResponse.interfaces";

export interface IBaseCateItem {
    id: number;
    title: string;
    picture: string;
    banner: string;
    description: string;
    url: string;
    showHome: number;
    order: number;
}

export interface IBrand extends IBaseCateItem { }
export interface ICategory extends IBaseCateItem { }

export type IResponseBrandList = IResponse<IBrand[]>;
export type IResponseCategoryList = IResponse<ICategory[]>;
