import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import Input from "../../components/Input";
import Page from "../../components/Page";
import Select from "../../components/Select";
import { useCreateProject } from "../../queries/projects";
import { useStrategies } from "../../queries/strategies";

export default function FormPage() {
  const { data: strategies, isLoading } = useStrategies();
  const create = useCreateProject();
  const { register, handleSubmit, reset } = useForm();
  const navigate = useNavigate();

  const onSubmit = (v: any) => {
    create.mutate(
      {
        name_project: v.name_project,
        type_ccus_strategies_id: Number(v.type_ccus_strategies_id),
      },
      { onSuccess: () => {
        reset();
        navigate("/projects");
      } }
    );
  };

  return (
    <Page title="Create Project">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="mb-6 grid grid-cols-2 gap-2 max-w-lg"
      >
        <label>
          <div className="text-sm">Name</div>
          <Input {...register("name_project", { required: true })} />
        </label>
        <label>
          <div className="text-sm">Strategy</div>
          <Select
            disabled={isLoading}
            {...register("type_ccus_strategies_id", { required: true })}
            options={(strategies ?? []).map((item) => ({
              label: item.name,
              value: String(item.id),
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
              navigate("/projects");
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
