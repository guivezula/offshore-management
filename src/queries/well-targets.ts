import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "../api/api";
import type { WellTargetsCreate, WellTargetsResponse } from "../types/well-target";

export function useWellTargets() {
  return useQuery<WellTargetsResponse[]>({
    queryKey: ["wells"],
    queryFn: async () => {
      const { data } = await api.get("/api/v1/reservoir/well_targets");
      return data;
    },
  });
}

export function useWellTargetsByProject(projectId: string) {
  return useQuery<WellTargetsResponse[]>({
    queryKey: ["wells", projectId],
    queryFn: async () => {
      const { data } = await api.get(
        `/api/v1/reservoir/well_targets/project_id/${projectId}`
      );
      return data;
    },
    enabled: Boolean(projectId),
  });
}

export function useCreateWellTarget() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (payload: WellTargetsCreate) => {
      const { data } = await api.post(
        "/api/v1/reservoir/well_targets",
        payload
      );
      return data as WellTargetsResponse;
    },
    onSuccess: (_data, variables) => {
      qc.invalidateQueries({ queryKey: ["wells"] });
      qc.invalidateQueries({ queryKey: ["wells", variables.project_id] });
    },
  });
}
