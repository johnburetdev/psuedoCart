import { useBearStore } from "@/store/bears.store";

const CountBear = () => {
  const bears = useBearStore((state) => state.bears);

  return (
    <div className="text-slate-700 text-sm">
      <span className="font-medium">Count:</span>{" "}
      <span className="ml-2 text-slate-900 font-semibold">{bears}</span>
    </div>
  );
};
export default CountBear;
