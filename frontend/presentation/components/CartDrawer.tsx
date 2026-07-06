"use client";

import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { selectCartItems, selectCartTotal } from "../store/selectors";
import { incrementItem, decrementItem, removeItem } from "../store/cartSlice";

export function CartDrawer({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const items = useAppSelector(selectCartItems);
  const total = useAppSelector(selectCartTotal);

  return createPortal(
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px]" onClick={onClose} />
      <div className="relative flex h-full w-full max-w-sm flex-col gap-4 overflow-y-auto border-l border-border bg-surface p-5 shadow-2xl">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">Your cart</h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1.5 text-muted transition-colors hover:bg-surface-muted hover:text-foreground"
            aria-label="Close cart"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M18 6 6 18M6 6l12 12" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {items.length === 0 ? (
          <p className="text-sm text-muted">Your cart is empty.</p>
        ) : (
          <div className="flex flex-col gap-3">
            {items.map((item) => (
              <div
                key={item.productId}
                className="flex items-center justify-between gap-2 rounded-lg border border-border bg-surface-muted/50 p-3"
              >
                <div className="flex flex-col">
                  <span className="text-sm font-medium">{item.name}</span>
                  <span className="text-xs text-muted">
                    ${item.price.toFixed(2)} x {item.qty}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => dispatch(decrementItem(item.productId))}
                    className="flex h-7 w-7 items-center justify-center rounded-full border border-border bg-surface transition-colors hover:bg-surface-muted"
                  >
                    -
                  </button>
                  <span className="w-4 text-center text-sm tabular-nums">{item.qty}</span>
                  <button
                    type="button"
                    disabled={item.qty >= item.maxQty}
                    onClick={() => dispatch(incrementItem(item.productId))}
                    className="flex h-7 w-7 items-center justify-center rounded-full border border-border bg-surface transition-colors hover:bg-surface-muted disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    +
                  </button>
                  <button
                    type="button"
                    onClick={() => dispatch(removeItem(item.productId))}
                    className="ml-1 text-xs font-medium text-danger transition-colors hover:text-danger-hover"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="mt-auto flex flex-col gap-3 border-t border-border pt-4">
          <div className="flex items-center justify-between text-base font-semibold">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <button
            type="button"
            disabled={items.length === 0}
            onClick={() => {
              onClose();
              router.push("/checkout");
            }}
            className="w-full rounded-full bg-primary py-2.5 text-sm font-medium text-primary-foreground shadow-sm transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-40"
          >
            Checkout
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
