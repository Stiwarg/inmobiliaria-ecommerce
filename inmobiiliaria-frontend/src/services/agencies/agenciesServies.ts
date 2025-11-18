import type { IAgenciesRepository, IAgency } from "../../types/agencies.type";
import { STRAPI_URL, StrapiApiClient } from "../shared";
import { AgenciesRepository } from "./repositories/agencies.repository";

export class AgenciesService {
  private repository: IAgenciesRepository;

  constructor() {
    const apiClient = new StrapiApiClient(STRAPI_URL);
    this.repository = new AgenciesRepository(apiClient);
  }

  async getAllAgencies(): Promise<IAgency[]> {
    return this.repository.getAllAgencies();
  }
}

export const agenciesService = new AgenciesService();
