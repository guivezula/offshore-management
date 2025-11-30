export interface ReservoirDetailsCreate {
  name_reservoir: string;
  project_id: string;
}

export interface ReservoirDetailsResponse {
  id: number;
  name_reservoir: string;
  project_id: string;
  created_at: string;
}
