import Page from "../components/Page";
import SimpleCard from "../components/SimpleCard";
import { useProjects } from "../queries/projects";
import { useReservoirs } from "../queries/reservoirs";
import { useWellTargets } from "../queries/well-targets";

export default function DashboardPage() {
  const projects = useProjects();
  const reservoirs = useReservoirs();
  const wells = useWellTargets();

  const wellsByReservoir = (reservoirs?.data ?? [])
    .map((r) => {
      const count = (wells.data ?? []).filter(
        (w) => w.reservoir_details_id === r.id
      ).length;
      return { reservoir: r.name_reservoir, wells: count, key: r.id };
    })
    .filter((item) => item.wells > 0);

  return (
    <Page title="Dashboard">
      <div className="p-4 grid grid-cols-3 gap-4">
        <h2 className="col-span-3 text-lg font-semibold mb-4">Overview</h2>
        <SimpleCard title="Projects" value={projects.data?.length ?? "—"} />
        <SimpleCard title="Reservoirs" value={reservoirs.data?.length ?? "—"} />
        <SimpleCard title="Well Targets" value={wells.data?.length ?? "—"} />
      </div>
      <div className="p-4 grid grid-cols-3 gap-4">
        <h2 className="col-span-3 text-lg font-semibold mb-4">
          Reservoir x Well Targets
        </h2>
        {wellsByReservoir.map((item) => (
          <SimpleCard
            key={item.key}
            title={item.reservoir}
            value={item.wells}
          />
        ))}
      </div>
    </Page>
  );
}
