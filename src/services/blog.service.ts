import { CONST_APIS, CONST_APIS_COMMON } from "@/constants/apis.constant";
import { CONST_METHODS } from "@/constants/methods.constant";
import { fetcher } from "@/helpers/fetcher.helper";
import {
    IResponseBlogDetail,
    IResponseBlogList,
    IResponseCategoryBlog,
    IResponseMetaBlog,
    IResponseRecentBlogs,
    IResponseRelatedBlogs,
    IResponseSchemaBlog,
    IResponseBlogByCategory,
} from "@/interfaces/model/IBlog.interface";
import { brand } from "@/constants/values.constant";

/**
 * Get blog categories
 * - Endpoint: /api/member/blog/get-categories/[brand]
 */
export const getBlogCategories = async (): Promise<IResponseCategoryBlog> => {
    return fetcher(
        `${CONST_APIS.FEATURES.MODEL.BLOG}/${CONST_APIS_COMMON.GET_CATEGORIES}/${brand}`,
        {
            method: CONST_METHODS.GET,
        }
    );
};

/**
 * Get blogs by category
 * - Endpoint: /api/member/blog/get-by-category/[brand]/[category]
 */
export const getBlogsByCategory = async (category: string, page: number = 1): Promise<IResponseBlogByCategory> => {
    return fetcher(
        `${CONST_APIS.FEATURES.MODEL.BLOG}/${CONST_APIS_COMMON.GET_BY_CATEGORY}/${brand}/${category}?page=${page}`,
        {
            method: CONST_METHODS.GET,
        }
    );
};

/**
 * Get paginated list of all blogs
 * - Endpoint: /blog/get-all/[brand]?page=[page]
 */
export const getBlogList = async (page: number = 1): Promise<IResponseBlogList> => {
    return fetcher(
        `${CONST_APIS.FEATURES.MODEL.BLOG}/${CONST_APIS_COMMON.GET_ALL}/${brand}?page=${page}`,
        {
            method: CONST_METHODS.GET,
        }
    );
};

/**
 * Get blog detail by slug
 * - Endpoint: /blog/[brand]/[slug]
 */
export const getBlogDetail = async (slug: string): Promise<IResponseBlogDetail> => {
    return fetcher(
        `${CONST_APIS.FEATURES.MODEL.BLOG}/${brand}/${slug}`,
        {
            method: CONST_METHODS.GET,
        }
    );
};

export const getMetaBlogDetail = async (slug: string): Promise<IResponseMetaBlog> => {
    return fetcher(
        `${CONST_APIS.FEATURES.MODEL.BLOG}/${CONST_APIS_COMMON.META}/${brand}/${slug}`,
        {
            method: CONST_METHODS.GET,
        }
    );
};

/**
 * Get blog schema JSON-LD data
 * - Endpoint: /blog/schema/[brand]/[slug]
 * - Used for SEO structured data in blog detail page
 */
export const getSchemaBlogDetail = async (slug: string): Promise<IResponseSchemaBlog> => {
    return fetcher(
        `${CONST_APIS.FEATURES.MODEL.BLOG}/${CONST_APIS_COMMON.SCHEMA}/${brand}/${slug}`,
        {
            method: CONST_METHODS.GET,
        }
    );
};





/**
 * Get recent blog posts
 * - Endpoint: /blog/new/[limit]/[brand]
 * - Used in news page sidebar
 */
export const getRecentBlogs = async (limit: number = 5): Promise<IResponseRecentBlogs> => {
    return fetcher(
        `${CONST_APIS.FEATURES.MODEL.BLOG}/${CONST_APIS_COMMON.NEW}/${limit}/${brand}`,
        {
            method: CONST_METHODS.GET,
        }
    );
};

/**
 * Get related blog posts by slug
 * - Endpoint: /blog/related/[brand]/[slug]
 * - Used in blog detail page sidebar
 */
export const getRelatedBlogs = async (slug: string): Promise<IResponseRelatedBlogs> => {
    return fetcher(
        `${CONST_APIS.FEATURES.MODEL.BLOG}/${CONST_APIS_COMMON.RELATED}/${brand}/${slug}`,
        {
            method: CONST_METHODS.GET,
        }
    );
};