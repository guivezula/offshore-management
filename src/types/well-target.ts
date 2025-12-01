export interface WellTargetsCreate {
  name: string;
  project_id: string;
  reservoir_details_id: number;
  type_well_targets_id: number;
  type_tubings_id: number;
  type_functions_id: number;
  entry_point_x: number;
  entry_point_y: number;
  entry_point_z: number;
  target_x: number;
  target_y: number;
  target_z: number;
  tec: number;
}

export interface WellTargetsResponse extends WellTargetsCreate {
  id: number;
  created_at: string;
}
