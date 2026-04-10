import { CONST_APIS, CONST_APIS_COMMON } from "@/constants/apis.constant";
import { CONST_METHODS } from "@/constants/methods.constant";
import { brand } from "@/constants/values.constant";
import { fetcher } from "@/helpers/fetcher.helper";
import {
  IResponseOption,
  IResponseProduct,
  IResponseRelatedProducts,
  IResponseSearchProducts,
  IResponseTopProduct,
  IShopFilterParams,
  IResponseShopProducts,
  IGetMetaProductResponse,
  IProductSchemaResponse,
  IResponseShopMeta,
  IResponseShopSchema,
  IResponseShowroom,
  IResponseCategoryProducts,
} from "@/interfaces/model/IProduct.interface";
import { IResponseProductFeatured } from "@/interfaces/model/IProductFeatured.interface";

export function getFeaturedProduct() {
  return fetcher<IResponseProductFeatured>(
    `${CONST_APIS.FEATURES.MODEL.PRODUCT}/${CONST_APIS_COMMON.FEATURED_PRODUCT}?slug_brand=${brand}`,
    {
      method: CONST_METHODS.GET,
    },
  )
}

export function getTopProducts() {
  return fetcher<IResponseTopProduct>(
    `${CONST_APIS.FEATURES.MODEL.PRODUCT}/${CONST_APIS_COMMON.TOP_PRODUCT}?brand=${brand}`,
    {
      method: CONST_METHODS.GET,
    },
  )
}


export function searchProducts(search: string) {
  return fetcher<IResponseSearchProducts>(
    `${CONST_APIS.FEATURES.MODEL.PRODUCT}/${CONST_APIS_COMMON.SEARCH
    }?brand=${brand}&search=${search}`,
    {
      method: CONST_METHODS.GET,
    },
  );
}




// Lấy chi tiết sản phẩm theo slug

export function getProduct(slug: string) {
  return fetcher<IResponseProduct>(
    `${CONST_APIS.FEATURES.MODEL.PRODUCT}/${brand}/${slug}`,
    {
      method: CONST_METHODS.GET,
    },
  );
}


export function getMetaProduct(slug: string) {
  return fetcher<IGetMetaProductResponse>(
    `${CONST_APIS.FEATURES.MODEL.PRODUCT}/${CONST_APIS_COMMON.META}/${brand}/${slug}`,
    {
      method: CONST_METHODS.GET,
    },
  );
}
export function getProductSchema(slug: string) {
  return fetcher<IProductSchemaResponse>(
    `${CONST_APIS.FEATURES.MODEL.PRODUCT}/${CONST_APIS_COMMON.SCHEMA}/${brand}/${slug}`,
    {
      method: CONST_METHODS.GET,
    },
  );
}

// schema mà và meta cho trang bộ sưu tập
export function getMetaShop(slug: string) {
  return fetcher<IResponseShopMeta>(
    `${CONST_APIS.FEATURES.MODEL.CATEGORY}/${CONST_APIS_COMMON.META}/${slug}`,
    {
      method: CONST_METHODS.GET,
    },
  );
}

export function getShopSchema(slug: string) {
  return fetcher<IResponseShopSchema>(
    `${CONST_APIS.FEATURES.MODEL.CATEGORY}/${CONST_APIS_COMMON.SCHEMA}/${slug}`,
    {
      method: CONST_METHODS.GET,
    },
  );
}




export function getOptions(slug: string, id?: number) {
  return fetcher<IResponseOption>(
    `${CONST_APIS.FEATURES.MODEL.PRODUCT}/${CONST_APIS_COMMON.OPTION_PRODUCT
    }?slug_brand=${brand}&slug_product=${slug}&selected_value_id=${id ?? null}`,
    {
      method: CONST_METHODS.GET,
    },
  );
}
export function getRelatedProducts(slug: string) {
  return fetcher<IResponseRelatedProducts>(
    `${CONST_APIS.FEATURES.MODEL.PRODUCT}/${CONST_APIS_COMMON.RELATED}/${brand}/${slug}`,
    {
      method: CONST_METHODS.GET,
    },
  );
}

 
/**
 * Lọc sản phẩm theo brand với các bộ lọc nâng cao
 * API: /api/member/product/search?brand=...&keyword=...&category=...&min_price=...&max_price=...&sort_by=...
 * @param params - Các tham số lọc từ IShopFilterParams
 * @returns Promise<IResponseShopProducts>
 */
export function getShopProducts(params: IShopFilterParams) {
  // Xây dựng query string từ params
  const queryParams = new URLSearchParams();

  // Brand là bắt buộc
  queryParams.append("brand", params.brand);

  // Thêm các params tùy chọn nếu có giá trị
  if (params.keyword?.trim()) {
    queryParams.append("keyword", params.keyword.trim());
  }

  if (params.category) {
    queryParams.append("category", params.category);
  }

  if (params.min_price !== undefined && params.min_price > 0) {
    queryParams.append("min_price", params.min_price.toString());
  }

  if (params.max_price !== undefined && params.max_price > 0) {
    queryParams.append("max_price", params.max_price.toString());
  }

  if (params.sort_by) {
    queryParams.append("sort_by", params.sort_by);
  }

  // Thêm page param (mặc định 1)
  if (params.page && params.page > 1) {
    queryParams.append("page", params.page.toString());
  }

  return fetcher<IResponseShopProducts>(
    `${CONST_APIS.FEATURES.MODEL.PRODUCT}/${CONST_APIS_COMMON.FILTER}?${queryParams.toString()}`,
    {
      method: CONST_METHODS.GET,
    },
  );
}

export function getProductLocation(slug: string, locationSlug?: string) {
  let url = `${CONST_APIS.FEATURES.MODEL.PRODUCT}/${CONST_APIS_COMMON.GET_LOCATION}/${slug}`;
  if (locationSlug) {
    url += `?location=${locationSlug}`;
  }
  return fetcher<IResponseShowroom>(
    url,
    {
      method: CONST_METHODS.GET,
    },
  );
}

export function getCategoryProducts(slugBrand: string) {
  return fetcher<any>(
    `${CONST_APIS.FEATURES.MODEL.PRODUCT}/category-products?slug_brand=${slugBrand}`,
    {
      method: CONST_METHODS.GET,
    }
  );
}