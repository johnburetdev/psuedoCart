import { useCartStore } from "@/store/cart.store";

const TotalProducts = () => {
  const getTotalItems = useCartStore((state) => state.getTotalItems());
  const getTotalPrice = useCartStore((state) => state.getTotalPrice());

  return (
    <div className="text-right space-y-1">
      <p className="text-slate-600 text-sm">
        Items:{" "}
        <span className="font-semibold text-slate-900">{getTotalItems}</span>
      </p>
      <p className="text-slate-900 font-semibold">
        Total:{" "}
        <span className="text-lg text-amber-600">
          ${getTotalPrice.toFixed(2)}
        </span>
      </p>
    </div>
  );
};
export default TotalProducts;
