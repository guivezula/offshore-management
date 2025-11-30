import { useNavigate } from "react-router-dom";
import Page from "../../components/Page";
import { Table } from "../../components/Table";
import { useReservoirs } from "../../queries/reservoirs";

export default function ListPage() {
  const { data, isLoading } = useReservoirs();
  const navigate = useNavigate();


  return (
    <Page title="Reservoirs" actionLabel="New reservoir" onActionClick={() => navigate("/reservoirs/new")}>
      {isLoading ? (
        <div>Loading...</div>
      ) : (
        <Table
          data={data || []}
          columns={[
            { key: "name_reservoir", header: "Name" },
            { key: "project_id", header: "UUID" },
            { key: "created_at", header: "Created" },
          ]}
        />
      )}
    </Page>
  );
}
