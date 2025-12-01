import { useQuery } from "@tanstack/react-query";
import { api } from "../api/api";
import type { GenericTypesResponse } from "../types/generic-types";

export function useTypeFunctions() {
  return useQuery<GenericTypesResponse[]>({
    queryKey: ["type_functions"],
    queryFn: async () => {
      const { data } = await api.get("/api/v1/reservoir/type_functions");
      return data;
    },
  });
}