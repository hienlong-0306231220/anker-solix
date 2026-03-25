import { IResponse } from "@/interfaces/common/IResponse.interfaces";
import { IUser } from "@/interfaces/model/IUser.interface";

export interface IAuthLogin {
  username: string;
  password: string;
  brand: string;
}
export interface IAuthRegister {
  email: string;
  username: string;
  fullName: string;
  password: string;
  password_confirmation: string;
  phone: string;
  address: string;
  brand: string;
  birthday: Date;
  provider: string;
  deliveryAddress: string;
  reciptentName: string;
  companyName: string;
  taxCode: string;
  companyAddress: string;
  companyPhone: string;
  companyEmail: string;
  type: string;
}

export interface IAuthLogout {

}

export interface IResponseLogin {
  status: boolean;
  message: string;
  token: string;
  data: IUser;
  error_code: number;

  errors?: {
    username?: string[];
    password?: string[];
    brand?: string[];
  };
}

export interface IAuthUpdate {
  status: boolean;
  message: string;
  data?: IUser;
  errors?: {
    username?: string[];
    fullName?: string[];
    email?: string[];
    phone?: string[];
    birthday?: string[];
    provider?: string[];
    brand?: string[];
    address?: string[];
  };
  error_code: number;
}

/**
 * Request payload for updating user profile
 * - Used by both agent and visitor user types
 * - Only basic profile fields can be updated
 * - Agent-specific fields are readonly and not included
 */
export interface IAuthUpdateRequest {
  fullName?: string;
  phone?: string;
  birthday?: string; // Format: dd-mm-yyyy
  address?: string;
}

export type IResponseUpdate = IResponse<IAuthUpdate>;
export type IResponseRegister = IResponse<IAuthRegister>;
export type IResponseMe = IResponse<IUser>;
export type IResponseLogout = IResponse<null>;

/**
 * Request payload for forgot password
 */
export interface IForgotPasswordRequest {
  identity: string; // Email or username
}

/**
 * Response for forgot password
 */
export interface IForgotPasswordResponse {
  status: boolean;
  message: string;
  error_code: number;
}

/**
 * Request payload for change password
 */
export interface IChangePasswordRequest {
  old_password: string;
  new_password: string;
  new_password_confirmation: string;
}

/**
 * Response for change password
 */
export interface IChangePasswordResponse {
  status: boolean;
  message: string;
  error_code: number;
}
