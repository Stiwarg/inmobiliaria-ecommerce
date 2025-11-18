export const ROUTES = {
  AUTH: {
    LOGIN: "/login",
    REGISTER: "/register",
  },
  PROFILE: {
    DASHBOARD: "/dashboard",
    USER_DASHBOARD: "/user-dashboard",
  },
  PUBLIC: {
    HOME: "/",
    DETAILS_PROPERTY: "/details-property",
    FILTERS_PROPERTIES: "/filters-properties",
  },
  ERROR: {
    NOT_FOUND: "*",
    UNAUTHROIZED: "/unauthorized",
  },
  PROPERTY: {
    ADD_PROPERTY: "/add-property",
    ALL_PROPERTY: "/all-property",
    MANAGEMENT_PROPERTIES: "/management-properties",
  },
} as const;
