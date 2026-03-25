import { IResponse } from "@/interfaces/common/IResponse.interfaces";

export interface IReview {
    id: number;
    productName: string;
    productUrl: string;
    reviewContent: string;
    reviewImages: string;
    picture: string;
    star: number;
}
export type IResponseReview = IResponse<IReview[]>;
