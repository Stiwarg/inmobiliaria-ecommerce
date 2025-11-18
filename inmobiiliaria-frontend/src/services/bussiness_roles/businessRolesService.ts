import type {
  IBusinessRole,
  IBusinessRoleRepository,
} from "../../types/bussinesRoles.types";
import { STRAPI_URL, StrapiApiClient } from "../shared";
import { BusinessRolesRepository } from "./repositories/businessRoles.repository";

export class BusinessRolesService {
  private repository: IBusinessRoleRepository;

  constructor() {
    const apiClient = new StrapiApiClient(STRAPI_URL);
    this.repository = new BusinessRolesRepository(apiClient);
  }

  async getRoleClientAndAgent(): Promise<IBusinessRole[]> {
    return this.repository.getRoleClientAndAgent();
  }

  async getAllRoles(): Promise<IBusinessRole[]> {
    return this.repository.getAllRoles();
  }
}

export const businessRolesService = new BusinessRolesService();
