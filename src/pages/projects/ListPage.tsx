import { useNavigate } from "react-router-dom";
import Page from "../../components/Page";
import { Table } from "../../components/Table";
import { useProjects } from "../../queries/projects";

export default function ListPage() {
  const { data, isLoading } = useProjects();
  const navigate = useNavigate();


  return (
    <Page title="Projects" actionLabel="New project" onActionClick={() => navigate("/projects/new")}>
      {isLoading ? (
        <div>Loading...</div>
      ) : (
        <Table
          data={data || []}
          columns={[
            { key: "name_project", header: "Name" },
            { key: "project_id", header: "UUID" },
            { key: "created_at", header: "Created" },
          ]}
        />
      )}
    </Page>
  );
}
