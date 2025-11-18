import type {
  IAgenciesRepository,
  IAgency,
} from "../../../types/agencies.type";
import type { IStrapiResponse } from "../../../types/strapi.types";
import { TOKEN_STRAPI } from "../../../utils/consts";
import type { IApiClient } from "../../shared";
import API_ENDPOINTS from "../../shared/api.endpoints";

export class AgenciesRepository implements IAgenciesRepository {
  private apiClient: IApiClient;
  constructor(apiClient: IApiClient) {
    this.apiClient = apiClient;
  }

  async getAllAgencies(): Promise<IAgency[]> {
    const agencies = await this.apiClient.get<IStrapiResponse<IAgency>>(
      API_ENDPOINTS.AGENCIES.BASE,
      TOKEN_STRAPI,
    );

    return agencies.data;
  }
}
