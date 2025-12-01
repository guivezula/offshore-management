import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import Input from "../../components/Input";
import Page from "../../components/Page";
import Select from "../../components/Select";
import { useReservoirs } from "../../queries/reservoirs";
import { useTypeTubings } from "../../queries/type-tubings";
import { useTypeWellTargets } from "../../queries/type-well-targets";
import { useTypeFunctions } from "../../queries/type_functions";
import { useCreateWellTarget } from "../../queries/well-targets";

export default function FormPage() {
  const create = useCreateWellTarget();
  const { register, handleSubmit, reset } = useForm();
  const navigate = useNavigate();

  const { data: reservoirs } = useReservoirs();
  const { data: typeWellTargets } = useTypeWellTargets();
  const { data: typeTubings } = useTypeTubings();
  const { data: typeFunctions } = useTypeFunctions();

  const onSubmit = (v: any) => {
    create.mutate(
      {
        name: v.name,
        project_id: v.project_id,
        reservoir_details_id: Number(v.reservoir_details_id),
        type_well_targets_id: Number(v.type_well_targets_id),
        type_tubings_id: Number(v.type_tubings_id),
        type_functions_id: Number(v.type_functions_id),
        entry_point_x: Number(v.entry_point_x),
        entry_point_y: Number(v.entry_point_y),
        entry_point_z: Number(v.entry_point_z),
        target_x: Number(v.target_x),
        target_y: Number(v.target_y),
        target_z: Number(v.target_z),
        tec: Number(v.tec),
      },
      { onSuccess: () => {
            navigate("/well-targets");
            reset();
      } }
    );
  };

  const handleReservoirChange = (e: any) => {
    const selectedReservoir = reservoirs?.find(
      (res) => res.id.toString() === e.target.value
    );
    if (selectedReservoir) {
      reset({
        project_id: selectedReservoir.project_id,
      });
    }
  };

  return (
    <Page title="Create Well Target">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="grid grid-cols-2 gap-3 max-w-3xl"
      >
        <label className="col-span-2">
          <div className="text-sm">Name</div>
          <Input {...register("name", { required: true })} />
        </label>

        <label className="max-sm:col-span-2">
          <div className="text-sm">Reservoir</div>
          <Select
            {...register("reservoir_details_id", { required: true })}
            options={[{value: "", label: "Select a reservoir"}, ...(reservoirs?.map((res) => ({
              value: res.id.toString(),
              label: res.name_reservoir,
            })) || [])]}
            onChange={handleReservoirChange} // Changed from onInput to onChange
          />
        </label>

        <label className="max-sm:col-span-2">
          <div className="text-sm">Project UUID</div>
          <Input
            {...register("project_id")}
            disabled
          />
        </label>

        <label className="max-sm:col-span-2">
          <div className="text-sm">Type Well Targets</div>
          <Select
            {...register("type_well_targets_id", { required: true })}
            options={[{value: "", label: "Select a type well target"}, ...(typeWellTargets?.map((type) => ({
              value: type.id.toString(),
              label: type.name,
            })) || [])]}
          />
        </label>

        <label className="max-sm:col-span-2">
          <div className="text-sm">Type Tubings</div>
          <Select
            {...register("type_tubings_id", { required: true })}
            options={[{value: "", label: "Select a type tubing"}, ...(typeTubings?.map((type) => ({
              value: type.id.toString(),
              label: type.name,
            })) || [])]}
          />
        </label>

        <label className="max-sm:col-span-2">
          <div className="text-sm">Type Functions</div>
          <Select
            {...register("type_functions_id", { required: true })}
            options={[{value: "", label: "Select a type function"}, ...(typeFunctions?.map((type) => ({
              value: type.id.toString(),
              label: type.name,
            })) || [])]}
          />
        </label>

        <label className="max-sm:col-span-2">
          <div className="text-sm">Entry Point X</div>
          <Input
            type="number"
            {...register("entry_point_x", { required: true })}
          />
        </label>

        <label className="max-sm:col-span-2">
          <div className="text-sm">Entry Point Y</div>
          <Input
            type="number"
            {...register("entry_point_y", { required: true })}
          />
        </label>

        <label className="max-sm:col-span-2">
          <div className="text-sm">Entry Point Z</div>
          <Input
            type="number"
            {...register("entry_point_z", { required: true })}
          />
        </label>

        <label className="max-sm:col-span-2">
          <div className="text-sm">Target X</div>
          <Input type="number" {...register("target_x", { required: true })} />
        </label>

        <label className="max-sm:col-span-2">
          <div className="text-sm">Target Y</div>
          <Input type="number" {...register("target_y", { required: true })} />
        </label>

        <label className="max-sm:col-span-2">
          <div className="text-sm">Target Z</div>
          <Input type="number" {...register("target_z", { required: true })} />
        </label>

        <label className="max-sm:col-span-2">
          <div className="text-sm">TEC</div>
          <Input
            type="number"
            step="0.01"
            {...register("tec", { required: true })}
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
                navigate("/well-targets");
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
