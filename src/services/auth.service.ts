import { CONST_APIS } from "@/constants/apis.constant";
import { CONST_METHODS } from "@/constants/methods.constant";
import { fetcher } from "@/helpers/fetcher.helper";
import {
  IAuthLogin,
  IAuthRegister,
  IAuthUpdate,
  IAuthUpdateRequest,
  IChangePasswordRequest,
  IChangePasswordResponse,
  IForgotPasswordRequest,
  IForgotPasswordResponse,
  IResponseLogin,
  IResponseLogout,
  IResponseMe,
  IResponseRegister,
} from "@/interfaces/model/IAuth.interface";

export function authLogin(body: IAuthLogin) {
  return fetcher<IResponseLogin>(
    `${CONST_APIS.FEATURES.COMMON.AUTH}/${CONST_APIS.FEATURES.AUTH.LOGIN}`,
    {
      method: CONST_METHODS.POST,
      body: JSON.stringify(body),
    },
  );
}

export function getMe() {
  return fetcher<IResponseMe>(
    `${CONST_APIS.FEATURES.COMMON.AUTH}/${CONST_APIS.FEATURES.AUTH.GET_ME}`,
    {
      method: CONST_METHODS.GET,
    },
  );
}
export function logout() {
  return fetcher<IResponseLogout>(
    `${CONST_APIS.FEATURES.COMMON.AUTH}/${CONST_APIS.FEATURES.AUTH.LOGOUT}`,
    {
      method: CONST_METHODS.POST,
    },
  );
}

export function register(body: IAuthRegister) {
  return fetcher<IResponseRegister>(
    `${CONST_APIS.FEATURES.COMMON.AUTH}/${CONST_APIS.FEATURES.AUTH.REGISTER}`,
    {
      method: CONST_METHODS.POST,
      body: JSON.stringify(body),
    },
  );
}

/**
 * Update user profile information
 * - Endpoint: /api/member/auth/update
 * - Used by both agent and visitor user types
 * - Only basic profile fields (fullName, phone, birthday, address) can be updated
 */
export function updateProfile(body: IAuthUpdateRequest) {
  // Debug: Log request payload

  return fetcher<IAuthUpdate>(
    `${CONST_APIS.FEATURES.COMMON.AUTH}/${CONST_APIS.FEATURES.AUTH.UPDATE}`,
    {
      method: CONST_METHODS.POST,
      body: JSON.stringify(body),
    },
  );
}

/**
 * Send forgot password request
 * - Endpoint: /api/member/auth/forgot-password
 * - Sends email with password reset link
 */
export function forgotPassword(body: IForgotPasswordRequest) {
  return fetcher<IForgotPasswordResponse>(
    `${CONST_APIS.FEATURES.COMMON.AUTH}/${CONST_APIS.FEATURES.AUTH.FORGET_PASSWORD}`,
    {
      method: CONST_METHODS.POST,
      body: JSON.stringify(body),
    },
  );
}

/**
 * Change password
 * - Endpoint: /api/member/auth/change-password
 * - Changes user password
 */
export function changePassword(body: IChangePasswordRequest) {
  return fetcher<IChangePasswordResponse>(
    `${CONST_APIS.FEATURES.COMMON.AUTH}/${CONST_APIS.FEATURES.AUTH.CHANGE_PASSWORD}`,
    {
      method: CONST_METHODS.POST,
      body: JSON.stringify(body),
    },
  );
}
