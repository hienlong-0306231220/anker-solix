import { IResponse } from "@/interfaces/common/IResponse.interfaces";
import { IBreadcrumb } from "@/interfaces/common/ICommon.interface";

export interface IBlogBase {
  id: number;
  title: string;
  slug: string;
  picture: string;
  author: string;
  categoryName: string;
  createdAt: string;
  updatedAt: string;
}

export interface ICategoryBlog {
  id: number;
  title: string;
  url: string;
}

export interface IBlogDetail extends IBlogBase {
  content: string;
}

export interface IBlogMeta {
  currentPage: number;
  lastPage: number;
  total: number;
  perPage: number;
}

export interface IBlogListData {
  items: IBlogBase[];
  meta: IBlogMeta;
}

export interface IBlogDetailData {
  blog: IBlogDetail;
  breadcrumb: IBreadcrumb[];
}


export interface IMetaBlog {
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

  twitter: {
    card: string;
    title: string;
    description: string;
    images: string[];
  };
}

export interface ISchemaBlog {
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

export interface IBlogCategoryData {
  items: IBlogBase[];
  meta: IBlogMeta;
}


export type IResponseSchemaBlog = IResponse<ISchemaBlog>;
export type IResponseMetaBlog = IResponse<IMetaBlog>;
export type IResponseCategoryBlog = IResponse<ICategoryBlog[]>;
export type IResponseBlogDetail = IResponse<IBlogDetailData>;
export type IResponseBlogList = IResponse<IBlogListData>;
export type IResponseBlogByCategory = IResponse<IBlogCategoryData>;
export type IResponseRecentBlogs = IResponse<IBlogBase[]>;
export type IResponseRelatedBlogs = IResponse<IBlogBase[]>;
