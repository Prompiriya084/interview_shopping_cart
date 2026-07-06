"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { isAxiosError } from "axios";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { selectCartItems, selectCartTotal } from "../store/selectors";
import { clearCart } from "../store/cartSlice";
import { useCreateOrderMutation } from "../../application/mutations/useCreateOrderMutation";
import { ErrorResponseDto } from "../../application/dtos/ErrorResponseDto";

export function CheckoutPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const items = useAppSelector(selectCartItems);
  const total = useAppSelector(selectCartTotal);
  const createOrder = useCreateOrderMutation();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleCheckout = () => {
    setErrorMessage(null);

    createOrder.mutate(
      {
        items: items.map((item) => ({ productId: item.productId, qty: item.qty })),
      },
      {
        onSuccess: () => {
          dispatch(clearCart());
          router.push("/ShoppingCart");
        },
        onError: (error) => {
          if (isAxiosError<ErrorResponseDto>(error) && error.response?.data?.errorDescription) {
            setErrorMessage(error.response.data.errorDescription);
          } else {
            setErrorMessage("Something went wrong while placing your order.");
          }
        },
      }
    );
  };

  if (items.length === 0) {
    return (
      <main className="mx-auto flex w-full max-w-2xl flex-col items-center gap-2 px-4 py-16 text-center">
        <span className="text-sm font-medium">Your cart is empty</span>
        <span className="text-sm text-muted">Add some products before checking out.</span>
      </main>
    );
  }

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-6 px-4 py-8 sm:px-6">
      <h1 className="text-2xl font-semibold tracking-tight">Checkout</h1>

      <div className="flex flex-col gap-3 rounded-xl border border-border bg-surface p-2 shadow-sm">
        {items.map((item) => (
          <div key={item.productId} className="flex items-center gap-3 border-b border-border p-2.5 last:border-b-0">
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-surface-muted">
              <Image
                src={`https://picsum.photos/seed/${item.productId}/200/200`}
                alt={item.name}
                fill
                sizes="64px"
                className="object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col">
              <span className="text-sm font-medium">{item.name}</span>
              <span className="text-xs text-muted">
                ${item.price.toFixed(2)} x {item.qty}
              </span>
            </div>
            <span className="text-sm font-semibold">${(item.price * item.qty).toFixed(2)}</span>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between rounded-xl border border-border bg-surface-muted/60 px-4 py-3 text-lg font-semibold">
        <span>Total</span>
        <span>${total.toFixed(2)}</span>
      </div>

      {errorMessage && (
        <p className="rounded-lg bg-danger/10 px-3 py-2 text-sm text-danger">{errorMessage}</p>
      )}

      <button
        type="button"
        disabled={createOrder.isPending}
        onClick={handleCheckout}
        className="w-full rounded-full bg-primary py-2.5 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-40"
      >
        {createOrder.isPending ? "Processing..." : "Checkout"}
      </button>
    </main>
  );
}
