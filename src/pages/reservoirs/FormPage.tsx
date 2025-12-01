import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import Input from "../../components/Input";
import Page from "../../components/Page";
import Select from "../../components/Select";
import { useProjects } from "../../queries/projects";
import { useCreateReservoir } from "../../queries/reservoirs";

export default function FormPage() {
  const { data: projects, isLoading } = useProjects();
  const create = useCreateReservoir();
  const { register, handleSubmit, reset } = useForm();
  const navigate = useNavigate();

  const onSubmit = (v: any) => {
    create.mutate(
      {
        name_reservoir: v.name_reservoir,
        project_id: v.project_id,
      },
      { onSuccess: () => {
        reset();
        navigate("/reservoirs");
      } }
    );
  };

  return (
    <Page title="Create Reservoir">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="mb-6 grid grid-cols-2 gap-3 max-w-lg"
      >
        <label>
          <div className="text-sm">Name</div>
          <Input {...register("name_reservoir", { required: true })} />
        </label>
        <label>
          <div className="text-sm">Project</div>
          <Select
            disabled={isLoading}
            {...register("project_id", { required: true })}
            options={(projects ?? []).map((item) => ({
              label: item.name_project,
              value: String(item.project_id),
            }))}
          />
        </label>
        <div className="col-span-2">
          <button className="px-3 py-2 bg-blue-600 text-white rounded">
            Create
          </button>
          <button
            type="button"
            onClick={() => {
              reset();
              navigate("/reservoirs");
            }}
            className="ml-2 px-3 py-2 bg-gray-300 text-black rounded"
          >
            Cancel
          </button>
        </div>
      </form>
    </Page>
  );
}
