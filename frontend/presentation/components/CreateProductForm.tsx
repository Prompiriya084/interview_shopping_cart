"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { productFormSchema, ProductFormValues } from "../../application/validation/productSchema";
import { useCreateProductMutation } from "../../application/mutations/useCreateProductMutation";

export function CreateProductForm() {
  const createProduct = useCreateProductMutation();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ProductFormValues>({
    resolver: zodResolver(productFormSchema),
    defaultValues: { name: "", price: 0, qty: 0 },
  });

  const onSubmit = (values: ProductFormValues) => {
    createProduct.mutate(values, {
      onSuccess: () => reset({ name: "", price: 0, qty: 0 }),
    });
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-wrap items-start gap-3 rounded-xl border border-border bg-surface p-4 shadow-sm"
    >
      <div className="flex flex-col gap-1">
        <label className="text-xs font-medium text-muted">Name</label>
        <input
          {...register("name")}
          className="rounded-lg border border-border bg-background px-2.5 py-1.5 text-sm outline-none focus:border-primary"
        />
        {errors.name && <span className="text-xs text-danger">{errors.name.message}</span>}
      </div>
      <div className="flex flex-col gap-1">
        <label className="text-xs font-medium text-muted">Price</label>
        <input
          type="number"
          step="0.01"
          {...register("price", { valueAsNumber: true })}
          className="w-24 rounded-lg border border-border bg-background px-2.5 py-1.5 text-sm outline-none focus:border-primary"
        />
        {errors.price && <span className="text-xs text-danger">{errors.price.message}</span>}
      </div>
      <div className="flex flex-col gap-1">
        <label className="text-xs font-medium text-muted">Qty</label>
        <input
          type="number"
          {...register("qty", { valueAsNumber: true })}
          className="w-20 rounded-lg border border-border bg-background px-2.5 py-1.5 text-sm outline-none focus:border-primary"
        />
        {errors.qty && <span className="text-xs text-danger">{errors.qty.message}</span>}
      </div>
      <button
        type="submit"
        disabled={createProduct.isPending}
        className="mt-5 rounded-full bg-primary px-4 py-1.5 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-40"
      >
        Add product
      </button>
    </form>
  );
}
