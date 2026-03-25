import { IResponse } from "@/interfaces/common/IResponse.interfaces";
export interface IItemProperty {
  id: number;
  title: string;
  description: string;
}
export type IResponseProperty = IResponse<{
  typeId: number;
  titleType: string;
  properties: IItemProperty[];
}>;
