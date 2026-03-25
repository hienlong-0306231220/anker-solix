import { IResponse } from "@/interfaces/common/IResponse.interfaces";

export interface IAdvertise {
  id: number;
  title: string;
  picture: string;
  positionId: number;
  width: number;
  height: number;
  link: string;
  target: string;
  description: string;
  order: number;
  type: "video" | "image";
}
export interface IAdPosition {
  quantity: number;
  id: number;
  title: string;
  url: string;
  description: string;
  order: number;

  advertises: IAdvertise[];
}
export type IResponseAdvertise = IResponse<{
  [key: string]: IAdPosition;
}>;
