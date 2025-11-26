"use client";

import { Item, useCartStore } from "@/store/cart.store";

const AddProduct = () => {
  const addToCart = useCartStore((state) => state.addToCart);

  const handleClickAddToCart = () => {
    const newItem: Item = {
      id: Date.now(),
      name: "Product" + Date.now(),
      price: Math.random() * 100,
    };

    addToCart(newItem);
  };
  return (
    <button
      onClick={handleClickAddToCart}
      className="bg-amber-600 hover:bg-amber-700 text-white font-medium py-2 px-4 rounded-md transition-colors shadow-sm"
    >
      Add to Cart
    </button>
  );
};
export default AddProduct;
