import { IBreadcrumb, IImage, IPagination } from "@/interfaces/common/ICommon.interface";
import { IResponse } from "@/interfaces/common/IResponse.interfaces";
 
export interface IProductBase {
  id: number;
  name: string;
  priceBase: number;
  marketPrice: number;
  stock: number;
  picture: string;
  isFavorite: boolean;
  url: string;
}
export interface IProduct extends IProductBase {
  shortDescription: string;
  description: string;
  categoryId: number;
  images: IImage[];
  status: boolean;
  quantity: number;
}
export interface ISearchProduct extends IProductBase { }
export interface IOptionSelect {
  optionId: number;
  valueId: number;
  price: number;
  name: string;
}
export interface IOptionValue {
  id: number;
  optionId: number;
  value: string;
  pvId: string | null;
  price: number;
  isChild: boolean;
}

export interface IOption {
  optionId: number;
  optionName: string;
  values: IOptionValue[];
}

export interface ISectionTwoHome {
  title: string;
  description: string;
  products: IProductBase[];
}


export interface IFavoriteProduct  {
  id: number;           
  createdAt: string;     
  product: IProductBase;
}

export type IResponseFavoriteProducts = IResponse<{
  items: IFavoriteProduct[];
  meta: IPagination;
  total: number
}>;


export type IResponseToggleFavorite  = IResponse<IFavoriteProduct>;



export type IResponseSearchProducts = IResponse<ISearchProduct[]>;




export type IResponseProduct = IResponse<{
  breadcrumb: IBreadcrumb[];
  product: IProduct;
}>;



export type IResponseOption = IResponse<IOption[]>;
export type IResponseRelatedProducts = IResponse<IProductBase[]>;
export type IResponseTopProduct = IResponse<IProductBase[]>;

// =============================================
// Shop Filter Interfaces
// =============================================

/**
 * Interface cho các params lọc sản phẩm trong Shop Page
 * Dùng cho API: /api/member/product/filter
 */
export interface IShopFilterParams {
  /** Slug của hãng phân phối (bắt buộc) */
  brand: string;
  /** Từ khóa tìm kiếm */
  keyword?: string;
  /** URL slug của danh mục sản phẩm (lấy từ field url của category) */
  category?: string;
  /** Giá tối thiểu */
  min_price?: number;
  /** Giá tối đa */
  max_price?: number;
  /** Sắp xếp theo giá: price_asc (thấp->cao), price_desc (cao->thấp) */
  sort_by?: "price_asc" | "price_desc";
  /** Trang hiện tại (mặc định 1) */
  page?: number;
}

/** Interface cho thông tin phân trang */
 

/** Interface cho data trả về từ API filter */
export interface IShopProductsData {
  items: IProductBase[];
  pagination: IPagination;
}

// schema mà và meta cho trang bộ sưu tập
export interface IShopSchema {
  categoryId: number;
  collectionPage: {
    "@context": string;
    "@type": "CollectionPage";
    name: string;
    description: string;
    url: string;
    image: string[];
    inLanguage: string;
    isPartOf: {
      "@type": "WebSite";
      name: string;
      url: string;
    };
    breadcrumb: {
      "@id": string;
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

export interface IShopMeta {
  title: string;
  description: string;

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
      alt: string; // thêm vì response có
    }[];
    type: string;
  };

  // thêm vì response có
  robots: {
    index: boolean;
    follow: boolean;
    googleBot: {
      index: boolean;
      follow: boolean;
      "max-image-preview": string; // "large"
      "max-video-preview": number; // -1
      "max-snippet": number; // -1
    };
  };

  twitter: {
    card: string;
    title: string;
    description: string;
    images: string[];
  };

  // thêm vì response có
  breadcrumb: Array<{
    name: string;
    label: string;
    item: string;
    href: string;
  }>;
}


// schema mà và meta cho trang chi tiết sản phẩm
export interface IProductSchema {
  productId: number;
  product: {
    "@context": string;
    "@type": "Product";
    name: string;
    description: string;
    image: string[];
    sku: string;
    offers: {
      "@type": "Offer";
      url: string;
      priceCurrency: string;
      price: string;
      availability: string;
      itemCondition: string;
      seller: {
        "@type": "Organization";
        name: string;
        url: string;
      };
    };
    aggregateRating: {
      "@type": "AggregateRating";
      ratingValue: number;
      reviewCount: number;
    };
  };
  breadcrumb: {
    "@context": string;
    "@type": "BreadcrumbList";
    itemListElement: Array<{
      "@type": "ListItem";
      position: number;
      name: string;
      item: string;
    }>;
  };
}

export interface IMetaProduct {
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
    type: string;
  };
  twitter: {
    card: string;
    title: string;
    description: string;
    images: string[];
  };
}

/** District item in location */
export interface IDistrict {
  id: number;
  name: string;
  slug: string;
}

/** Location item (City/Province) */
export interface ILocation {
  id: number;
  name: string;
  slug: string;
  district: IDistrict[];
}

/** Showroom item */
export interface IShowroom {
  id: number;
  name: string;
  address: string;
  phone: string;
  map_url: string;
  location: {
    district: string;
    province: string;
  };
}

/** Data wrapper for location API */
export interface IProductLocationData {
  locations: ILocation[];
  showrooms: IShowroom[];
  total: number;
}

export type IResponseShowroom = IResponse<IProductLocationData>;

/** Response type cho API lọc sản phẩm với pagination */
export type IResponseShopProducts = IResponse<IShopProductsData>;


export type IGetMetaProductResponse = IResponse<IMetaProduct>;
export type IProductSchemaResponse = IResponse<IProductSchema>;

export type IResponseShopMeta = IResponse<IShopMeta>;
export type IResponseShopSchema = IResponse<IShopSchema>;

export interface ICategoryMenuProduct {
  id: number;
  title: string;
  name?: string;
  picture?: string | null;
  friendly_url?: string | null;
  short_description?: string | null;
  homepage_url?: string | null;
}

export interface ICategoryMenuItem {
  id: number;
  title: string;
  friendly_url?: string | null;
  products: ICategoryMenuProduct[];
}

export type IResponseCategoryProducts = IResponse<ICategoryMenuItem[]>;
