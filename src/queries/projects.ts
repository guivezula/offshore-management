import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { api } from "../api/api";
import type { ProjectCreate, ProjectResponse } from "../types/project";

export function useProjects() {
  return useQuery<ProjectResponse[]>({
    queryKey: ["projects"],
    queryFn: async () => {
      const { data } = await api.get("/api/v1/reservoir/projects");
      return data;
    },
  });
}

export function useCreateProject() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (payload: ProjectCreate) => {
      const { data } = await api.post("/api/v1/reservoir/projects", payload);
      return data as ProjectResponse;
    },
    onSuccess: () => qc.invalidateQueries({ queryKey: ["projects"] }),
  });
}
