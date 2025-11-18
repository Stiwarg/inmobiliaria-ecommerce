import type { IAgency } from "../types/agencies.type";
import { agenciesService } from "../services/agencies";
import { useFetchEntities } from "./hooksGenerics/useFetchEntities";

export function useAgencies() {
  return useFetchEntities<IAgency>(
    () => agenciesService.getAllAgencies(),
    "Agencias",
  );
}
