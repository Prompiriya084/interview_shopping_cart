"use client";

import Image from "next/image";
import { Product } from "../../domain/entities/Product";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { addItem } from "../store/cartSlice";
import { selectCartQtyForProduct } from "../store/selectors";

export function ProductCard({ product }: { product: Product }) {
  const dispatch = useAppDispatch();
  const cartQty = useAppSelector(selectCartQtyForProduct(product.id));
  const isOutOfStock = product.qty === 0;
  const isMaxedInCart = cartQty >= product.qty;

  return (
    <div className="group flex flex-col overflow-hidden rounded-xl border border-border bg-surface shadow-sm transition-shadow hover:shadow-md">
      <div className="relative aspect-4/3 w-full bg-surface-muted">
        <Image
          src={`https://picsum.photos/seed/${product.id}/400/300`}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {isOutOfStock && (
          <span className="absolute top-2 left-2 rounded-full bg-danger px-2 py-0.5 text-xs font-medium text-white">
            Out of stock
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-1 p-3.5">
        <span className="font-medium leading-tight">{product.name}</span>
        <span className="text-sm text-muted">${product.price.toFixed(2)}</span>
        {!isOutOfStock && <span className="text-xs text-muted">{product.qty} in stock</span>}
        <button
          type="button"
          disabled={isOutOfStock || isMaxedInCart}
          onClick={() => dispatch(addItem(product))}
          className="mt-3 rounded-full bg-primary py-1.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-hover disabled:cursor-not-allowed disabled:bg-surface-muted disabled:text-muted"
        >
          {isOutOfStock ? "Out of stock" : isMaxedInCart ? "Max in cart" : "Add to cart"}
        </button>
      </div>
    </div>
  );
}
