import { businessRolesService } from "../services/bussiness_roles/businessRolesService";
import type { IBusinessRole } from "../types/bussinesRoles.types";
import { useFetchEntities } from "./hooksGenerics/useFetchEntities";

export function useBusinessRole() {
  return useFetchEntities<IBusinessRole>(
    () => businessRolesService.getRoleClientAndAgent(),
    "Roles de negocio",
  );
}
