import { useQuery } from "@tanstack/react-query";
import { api } from "../api/api";
import type { StrategyResponse } from "../types/strategy";

export const useStrategies = () => {
    return useQuery<StrategyResponse[]>({
    queryKey: ["strategies"],
    queryFn: async () => {
      const { data } = await api.get("/api/v1/reservoir/type_ccus_strategies");
      return data;
    },
  });
};