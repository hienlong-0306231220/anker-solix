import { IResponse } from "@/interfaces/common/IResponse.interfaces";

export interface ICheckWarranty {
    id: number;
    productName: string;
    serialNumber: string;
    startDate: string;
    expirationDate: string;
    createdAt: string;
    type: string;
    daysRemaining: number;
}

export interface ICheckWarrantyPayload {
    serialNumber: string;
}

export type IResponseCheckWarranty = IResponse<ICheckWarranty>;
