import SimpleCard from '../components/SimpleCard'
import { useProjects } from '../queries/projects'
import { useReservoirs } from '../queries/reservoirs'
import { useWells } from '../queries/wells'

export default function DashboardPage() {
  const projects = useProjects()
  const reservoirs = useReservoirs()
  const wells = useWells()

  return (
    <div className="p-4 grid grid-cols-3 gap-4">
      <SimpleCard title="Projects" value={projects.data?.length ?? '—'} />
      <SimpleCard title="Reservoirs" value={reservoirs.data?.length ?? '—'} />
      <SimpleCard title="Wells" value={wells.data?.length ?? '—'} />
    </div>
  )
}