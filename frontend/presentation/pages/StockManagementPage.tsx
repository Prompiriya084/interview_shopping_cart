"use client";

import { useProductsQuery } from "../../application/queries/useProductsQuery";
import { CreateProductForm } from "../components/CreateProductForm";
import { ProductFormRow } from "../components/ProductFormRow";

export function StockManagementPage() {
  const { data: products, isLoading, isError } = useProductsQuery();

  return (
    <main className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-8 sm:px-6">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Stock Management</h1>
        <p className="text-sm text-muted">Create, edit, and manage product stock levels.</p>
      </div>

      <CreateProductForm />

      {isLoading && <p className="text-sm text-muted">Loading products...</p>}
      {isError && <p className="text-sm text-danger">Failed to load products.</p>}

      {products && (
        <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-sm">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-border bg-surface-muted/60">
                <th className="p-2.5 text-xs font-medium text-muted">ID</th>
                <th className="p-2.5 text-xs font-medium text-muted">Name</th>
                <th className="p-2.5 text-xs font-medium text-muted">Price</th>
                <th className="p-2.5 text-xs font-medium text-muted">Qty</th>
                <th className="p-2.5 text-xs font-medium text-muted">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <ProductFormRow key={product.id} product={product} />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}
