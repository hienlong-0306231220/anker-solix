import { IResponse } from "@/interfaces/common/IResponse.interfaces";
 
export type FooterItemType =
  | "brand"
  | "social"
  | "link"
  | "contact"
  | "feature";

export interface IFooterItem {
  id: number;
  type: FooterItemType;
  subkey: string | null;
  title: string;
  value: string | null;
  url: string | null;
  icon: string | null;
  orderNo: number;
}

export type IFooterResponse = IResponse<{
  brand?: IFooterItem[];
  social?: IFooterItem[];
  links?: IFooterItem[];
  contact?: IFooterItem[];
  features?: IFooterItem[];
  map?: string;
  blogsPolicy: IFooterItem[];
}>;
