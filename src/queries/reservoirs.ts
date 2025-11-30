import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "../api/api";
import type {
    ReservoirDetailsCreate,
    ReservoirDetailsResponse,
} from "../types/reservoir";

export function useReservoirs() {
  return useQuery<ReservoirDetailsResponse[]>({
    queryKey: ["reservoirs"],
    queryFn: async () => {
      const { data } = await api.get("/api/v1/reservoir/reservoir_details");
      return data;
    },
  });
}

export function useCreateReservoir() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (payload: ReservoirDetailsCreate) => {
      const { data } = await api.post(
        "/api/v1/reservoir/reservoir_details",
        payload
      );
      return data as ReservoirDetailsResponse;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["reservoirs"] }),
  });
}
