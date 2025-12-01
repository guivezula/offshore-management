import SimpleCard from "../components/SimpleCard";
import { useProjects } from "../queries/projects";
import { useReservoirs } from "../queries/reservoirs";
import { useWellTargets } from "../queries/well-targets";

export default function DashboardPage() {
  const projects = useProjects();
  const reservoirs = useReservoirs();
  const wells = useWellTargets();

  return (
    <div className="p-4 grid grid-cols-3 gap-4">
      <SimpleCard title="Projects" value={projects.data?.length ?? "—"} />
      <SimpleCard title="Reservoirs" value={reservoirs.data?.length ?? "—"} />
      <SimpleCard title="Well Targets" value={wells.data?.length ?? "—"} />
    </div>
  );
}
