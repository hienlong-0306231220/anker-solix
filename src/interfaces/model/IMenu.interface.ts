import { IResponse } from "@/interfaces/common/IResponse.interfaces";


export interface IMenuItem {
  id: number;
  label: string;
  link?: string;
  target: string;
  children?: IMenuItem[];
  isLink: boolean;
}
export type IResponseMenu = IResponse<IMenuItem[]>;
