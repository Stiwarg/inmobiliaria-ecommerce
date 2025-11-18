export const STRAPI_URL = import.meta.env.VITE_STRAPI_HOST;

export const TOKEN_STRAPI = import.meta.env.VITE_STRAPI_TOKEN;

export const AuthActionTypes = {
  AUTH_START: "AUTH_START",
  AUTH_SUCCESS: "AUTH_SUCCESS",
  AUTH_FAILURE: "AUTH_FAILURE",
  AUTH_LOGOUT: "AUTH_LOGOUT",
  CLEAR_ERROR: "CLEAR_ERROR",
} as const;

export const AuthTokenName = {
  AUTH_TOKEN: "auth_token",
} as const;
