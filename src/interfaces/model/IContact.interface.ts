import { IResponse } from "@/interfaces/common/IResponse.interfaces";

export interface IContactPayload {
    name: string;
    email: string;
    phone: string;
    content: string;
    brand: string;
}

export interface IContact {
    id: number;
    title: string;
    description: string;
    companyInfo: string;
    contactInfo: string;
    address: string;
    mail: string;
    website: string;
    payment: string;
    createdAt: string;
    updatedAt: string;
}

export type IContactResponse = IResponse<IContact>;