import { IResponse } from "@/interfaces/common/IResponse.interfaces";

export interface IPolicy {
    id: number;
    title: string;
    picture: string;
    shortDesc: string;
    slug: string;
    view: number;
    createdAt: string;
}

export interface IPolicyDetail {
    id: number;
    title: string;
    picture: string;
    shortDesc: string;
    slug: string;
    view: number;
    createdAt: string;
    description: string;
}

export interface IMetaPolicy {
    title: string;
    description: string;
    keywords: string;

    icons: {
        rel: string;
        url: string;
    }[];

    alternates: {
        canonical: string;
    };

    openGraph: {
        title: string;
        description: string;
        url: string;
        siteName: string;
        images: {
            url: string;
            width: number;
            height: number;
        }[];
        type: string; // ví dụ: "website"
    };

    twitter: {
        card: string; // ví dụ: "summary_large_image"
        title: string;
        description: string;
        images: string[];
    };
}

export interface IPolicySchema {
    policyId: number;

    schema: {
        "@context": string;
        "@type": string;

        itemListElement: {
            "@type": string;
            position: number;
            name: string;
            item: string;
        }[];
    };
}



export type IResponsePolicy = IResponse<IPolicy[]>;
export type IResponsePolicyDetail = IResponse<IPolicyDetail>;
export type IResponsePolicyMeta = IResponse<IMetaPolicy>;
export type IResponsePolicySchema = IResponse<IPolicySchema>;
