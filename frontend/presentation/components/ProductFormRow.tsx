"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Product } from "../../domain/entities/Product";
import { productFormSchema, ProductFormValues } from "../../application/validation/productSchema";
import { useUpdateProductMutation } from "../../application/mutations/useUpdateProductMutation";
import { useDeleteProductMutation } from "../../application/mutations/useDeleteProductMutation";

export function ProductFormRow({ product }: { product: Product }) {
  const [isEditing, setIsEditing] = useState(false);

  const updateProduct = useUpdateProductMutation();
  const deleteProduct = useDeleteProductMutation();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ProductFormValues>({
    resolver: zodResolver(productFormSchema),
    defaultValues: { name: product.name, price: product.price, qty: product.qty },
  });

  const isSaving = updateProduct.isPending;

  const onSave = async (values: ProductFormValues) => {
    await updateProduct.mutateAsync({
      id: product.id,
      request: { name: values.name, price: values.price, qty: values.qty },
    });

    setIsEditing(false);
  };

  const handleCancel = async () => {
    reset({ name: product.name, price: product.price, qty: product.qty });
    await deleteProduct.mutateAsync(product.id)
    setIsEditing(false);
  };

  const inputClass =
    "w-full rounded-lg border border-border bg-background px-2.5 py-1.5 text-sm outline-none focus:border-primary";

  if (isEditing) {
    return (
      <tr className="border-b border-border align-top">
        <td className="p-2.5 text-sm text-muted">{product.id}</td>
        <td className="p-2.5">
          <input {...register("name")} className={inputClass} />
          {errors.name && <div className="mt-1 text-xs text-danger">{errors.name.message}</div>}
        </td>
        <td className="p-2.5">
          <input
            type="number"
            step="0.01"
            {...register("price", { valueAsNumber: true })}
            className={`w-24 ${inputClass}`}
          />
          {errors.price && <div className="mt-1 text-xs text-danger">{errors.price.message}</div>}
        </td>
        <td className="p-2.5">
          <input type="number" {...register("qty", { valueAsNumber: true })} className={`w-20 ${inputClass}`} />
          {errors.qty && <div className="mt-1 text-xs text-danger">{errors.qty.message}</div>}
        </td>
        <td className="flex gap-2 p-2.5">
          <button
            type="button"
            disabled={isSaving}
            onClick={handleSubmit(onSave)}
            className="rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-40"
          >
            Save
          </button>
          <button
            type="button"
            onClick={handleCancel}
            className="rounded-full border border-border px-3 py-1 text-xs font-medium transition-colors hover:bg-surface-muted"
          >
            Cancel
          </button>
        </td>
      </tr>
    );
  }

  return (
    <tr className="border-b border-border transition-colors hover:bg-surface-muted/50">
      <td className="p-2.5 text-sm text-muted">{product.id}</td>
      <td className="p-2.5 text-sm font-medium">{product.name}</td>
      <td className="p-2.5 text-sm">${product.price.toFixed(2)}</td>
      <td className="p-2.5 text-sm">{product.qty}</td>
      <td className="flex gap-2 p-2.5">
        <button
          type="button"
          onClick={() => setIsEditing(true)}
          className="rounded-full border border-border px-3 py-1 text-xs font-medium transition-colors hover:bg-surface-muted"
        >
          Edit
        </button>
        <button
          type="button"
          disabled={deleteProduct.isPending}
          onClick={() => deleteProduct.mutate(product.id)}
          className="rounded-full px-3 py-1 text-xs font-medium text-danger transition-colors hover:bg-danger/10 disabled:cursor-not-allowed disabled:opacity-40"
        >
          Delete
        </button>
      </td>
    </tr>
  );
}
