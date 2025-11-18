import type {
  IBusinessRole,
  IBusinessRoleRepository,
} from "../../../types/bussinesRoles.types";

import type { IApiClient } from "../../../types/auth.types";
import API_ENDPOINTS from "../../shared/api.endpoints";
import { TOKEN_STRAPI } from "../../../utils/consts";
import type { IStrapiResponse } from "../../../types/strapi.types";

export class BusinessRolesRepository implements IBusinessRoleRepository {
  private apiClient: IApiClient;
  constructor(apiClient: IApiClient) {
    this.apiClient = apiClient;
  }

  async getRoleClientAndAgent(): Promise<IBusinessRole[]> {
    const queryParams = await this.apiClient.get<
      IStrapiResponse<IBusinessRole>
    >(API_ENDPOINTS.BUSINESS_ROLES.FILTERS_ROLE, TOKEN_STRAPI);

    console.log("respuesta del backend:", queryParams.data);
    return queryParams.data;
  }

  async getAllRoles(): Promise<IBusinessRole[]> {
    const roles = await this.apiClient.get<IBusinessRole[]>(
      API_ENDPOINTS.BUSINESS_ROLES.BASE,
    );

    return roles;
  }
}
