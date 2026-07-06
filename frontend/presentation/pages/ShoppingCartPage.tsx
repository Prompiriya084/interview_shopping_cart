"use client";

import { useProductsQuery } from "../../application/queries/useProductsQuery";
import { ProductGrid } from "../components/ProductGrid";

export function ShoppingCartPage() {
  const { data: products, isLoading, isError } = useProductsQuery();

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Products</h1>
        <p className="text-sm text-muted">Browse what&apos;s in stock and add items to your cart.</p>
      </div>

      {isLoading && <p className="text-sm text-muted">Loading products...</p>}
      {isError && <p className="text-sm text-danger">Failed to load products.</p>}
      {products && <ProductGrid products={products} />}
    </main>
  );
}
