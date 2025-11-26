import { useCartStore } from "@/store/cart.store";

const ListProduct = () => {
  const items = useCartStore((state) => state.items);
  const removeFromCart = useCartStore((state) => state.removeFromCart);

  return (
    <div className="space-y-3">
      {items.length === 0 ? (
        <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-8 text-center">
          <p className="text-slate-500 text-sm">Your cart is empty</p>
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden">
          {items.map((item, idx) => (
            <div
              key={item.id}
              className={`flex items-center justify-between p-4 ${
                idx !== items.length - 1 ? "border-b border-slate-100" : ""
              }`}
            >
              <div className="flex flex-col">
                <span className="text-slate-900 font-medium">{item.name}</span>
                <span className="text-slate-500 text-sm">ID: {item.id}</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <span className="text-slate-900 font-semibold text-lg">
                    ${item.price.toFixed(2)}
                  </span>
                </div>
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="bg-red-600 hover:bg-red-700 text-white font-medium py-1 px-3 rounded-md transition-colors text-sm"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
export default ListProduct;
