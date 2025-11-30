export interface ProjectCreate {
  name_project: string;
  type_ccus_strategies_id: number;
}

export interface ProjectResponse {
  id: number;
  project_id: string;
  name_project: string;
  type_ccus_strategies_id: number;
  created_at: string;
}
