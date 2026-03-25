import { IResponse } from "@/interfaces/common/IResponse.interfaces";
export interface IProductFeatured {
    id: number;
    title: string;
    name: string;
    description: string;
    picture: string;
    url: string;
}
export type IResponseProductFeatured = IResponse<IProductFeatured[]>
