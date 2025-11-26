"use client";

import CountBear from "@/components/bear/count.bear";
import IncreaseBear from "@/components/bear/increase.bear";
import AddProduct from "@/components/product/add.product";
import ListProduct from "@/components/product/list.product";
import TotalProducts from "@/components/product/total.product";
import { useBearStore } from "@/store/bears.store";
import { useCartStore } from "@/store/cart.store";
import { useEffect } from "react";

const HomePage = () => {
  const bears = useBearStore((state) => state.bears);

  useEffect(() => {
    useCartStore.persist.rehydrate();
  }, []);
  return (
    <div className="space-y-8">
      {/* Header */}
      <header className="bg-white rounded-lg shadow-sm border border-slate-200 p-6 space-y-2">
        <h1>Cart</h1>
        <p className="text-slate-600">
          Simple simulacion de un carrito para prueba de zustand
        </p>
      </header>

      {/* Bears Section */}
      <section className="bg-white rounded-lg shadow-sm border border-slate-200 p-6 space-y-4">
        <h2>Bear Count</h2>
        <div className="flex items-center justify-between">
          <CountBear />
          <IncreaseBear />
        </div>
      </section>

      <hr />

      {/* Products Section */}
      <section className="space-y-4">
        <h2 className="text-xl font-semibold text-slate-900 px-1">
          Shopping Cart
        </h2>
        <ListProduct />
        <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-6 space-y-4">
          <div className="flex gap-4 items-center">
            <AddProduct />
            <TotalProducts />
          </div>
        </div>
      </section>
    </div>
  );
};
export default HomePage;
