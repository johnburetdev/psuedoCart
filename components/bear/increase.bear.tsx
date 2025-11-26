import { useBearStore } from "@/store/bears.store";

const IncreaseBear = () => {
  const increasePopulation = useBearStore((state) => state.increasePulation);
  return (
    <button
      className="bg-slate-800 hover:bg-slate-900 text-white font-medium py-2 px-4 rounded-md transition-colors shadow-sm"
      onClick={increasePopulation}
    >
      Increase
    </button>
  );
};
export default IncreaseBear;
