import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Page from "../../components/Page";
import Select from "../../components/Select";
import { Table } from "../../components/Table";
import {
  useWellTargets,
  useWellTargetsByProject,
} from "../../queries/well-targets";

export default function ListPage() {
  const { data: allWells, isLoading } = useWellTargets();
  const projects = new Set(allWells?.map((well) => well.project_id));
  const [projectFilter, setProjectFilter] = useState<string | null>(null);
  const wellsByProject = useWellTargetsByProject(projectFilter || "");
  const navigate = useNavigate();

  return (
    <Page
      title="Well Targets"
      actionLabel="New well target"
      onActionClick={() => navigate("/well-targets/new")}
    >
      <div className="mb-4">
        <label className="block text-sm mb-1">Filter by project UUID</label>
        <Select
          options={
            projects
              ? [
                  { value: "", label: "Choose a project" },
                  ...Array.from(projects).map((proj) => ({
                    value: proj,
                    label: proj,
                  })),
                ]
              : []
          }
          onChange={(e) => setProjectFilter(e.target.value)}
        />
      </div>

      <Table
        data={(projectFilter ? wellsByProject.data : allWells) || []}
        columns={[
          { key: "name", header: "Name" },
          { key: "project_id", header: "Project UUID" },
          { key: "reservoir_details_id", header: "Reservoir ID" },
        ]}
        loading={projectFilter ? wellsByProject.isLoading : isLoading}
      />
    </Page>
  );
}
