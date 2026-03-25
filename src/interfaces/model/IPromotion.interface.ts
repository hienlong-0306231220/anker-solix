import { IBreadcrumb, IPagination } from "@/interfaces/common/ICommon.interface";
import { IResponse } from "@/interfaces/common/IResponse.interfaces";

export interface IPromotionBase {
  id: number;
  title: string;
  slug: string;
  picture: string;
  author: string;
  categoryName: string;
  isPromotion: boolean;
  isExpired: boolean;
  startDate: string;
  endDate: string;
  createdAt: string;
}

export interface IPromotion extends IPromotionBase {
  content: string;
}

export type IPromotionDetailData =
  | IPromotion
  | {
      promotion?: IPromotion;
      item?: IPromotion;
      items?: IPromotion[];
      breadcrumb?: IBreadcrumb[];
    };

export interface IPromotionMeta {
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
  robots: {
    index: boolean;
    follow: boolean;
    "max-image-preview": string;
    "max-snippet": number;
    "max-video-preview": number;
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
      alt: string;
    }[];
    locale: string;
    type: string;
    publishedTime: string;
    modifiedTime: string;
    authors: string[];
  };
  twitter?: {
    card: string;
    title: string;
    description: string;
    images: string[];
  };
}

export interface IPromotionSchema {
  newsId: number;
  newsArticle: {
    "@context": string;
    "@type": "NewsArticle";
    mainEntityOfPage: {
      "@type": "WebPage";
      "@id": string;
    };
    headline: string;
    name: string;
    description: string;
    image: string;
    inLanguage: string;
    articleSection: string;
    datePublished: string;
    dateModified: string;
    url: string;
    isAccessibleForFree: boolean;
    author: {
      "@type": "Organization";
      name: string;
    };
    publisher: {
      "@type": "Organization";
      name: string;
      logo: {
        "@type": "ImageObject";
        url: string;
      };
    };
    isPartOf: {
      "@type": "WebSite";
      name: string;
      url: string;
    };
    identifier: {
      "@type": "PropertyValue";
      name: string;
      value: number;
    };
  };
  breadcrumb: {
    "@context": string;
    "@type": "BreadcrumbList";
    "@id": string;
    itemListElement: Array<{
      "@type": "ListItem";
      position: number;
      name: string;
      item: string;
    }>;
  };
}

export type IResponsePromotions = IResponse<{
  items: IPromotionBase[];
  breadcrumb: IBreadcrumb[];
  meta: IPagination;
}>;

export type IResponsePromotion = IResponse<{
 
  items: IPromotion;
   breadcrumb: IBreadcrumb[];
}  >;

export type IResponsePromotionMeta = IResponse<IPromotionMeta>;
export type IResponsePromotionSchema = IResponse<IPromotionSchema>;
