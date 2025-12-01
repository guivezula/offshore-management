import { useQuery } from "@tanstack/react-query";
import { api } from "../api/api";
import type { GenericTypesResponse } from "../types/generic-types";

export function useTypeWellTargets() {
  return useQuery<GenericTypesResponse[]>({
    queryKey: ["type_well_targets"],
    queryFn: async () => {
      const { data } = await api.get("/api/v1/reservoir/type_well_targets");
      return data;
    },
  });
}