const API_ENDPOINTS = {
  AUTH: {
    LOGIN: "/api/auth/local",
    REGISTER: "/api/auth/custom-register",
    FORGOT_PASSWORD: "/api/auth/forgot-password",
    RESET_PASSWORD: "/api/auth/reset-password",
    CHANGE_PASSWORD: "/api/auth/change-password",
    ME: "/api/auth/custom-me",
  },
  USERS: {
    BASE: "/api/users",
    PROFILE: "/api/users/me",
    UPDATE_PROFILE: "/api/users/me",
    UPLOAD_AVATAR: "/api/users/me/avatar",
    BY_ID: (id: number) => `/api/users/${id}`,
  },

  AGENCIES: {
    BASE: "/api/agencies",
    BY_ID: (id: number) => `/api/agencies/${id}`,
  },
  BUSINESS_ROLES: {
    BASE: "/api/business-roles",
    BY_ID: (id: number) => `/api/business-roles/${id}`,
    FILTERS_ROLE:
      "/api/business-roles?filters[name][$in][0]=Agent&filters[name][$in][1]=Client",
  },
} as const;

export type TApiEndpoints = typeof API_ENDPOINTS;
export default API_ENDPOINTS;
