"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAppSelector } from "../store/hooks";
import { selectCartCount } from "../store/selectors";
import { CartDrawer } from "./CartDrawer";

const navLinks = [
  { href: "/ShoppingCart", label: "Shop" },
  { href: "/stockmanagement", label: "Stock Management" },
];

export function Header() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const cartCount = useAppSelector(selectCartCount);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-surface/80 backdrop-blur supports-backdrop-filter:bg-surface/60">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <div className="flex items-center gap-6">
          <span className="text-base font-semibold tracking-tight">ShoppingCartApp</span>
          <nav className="flex items-center gap-1 text-sm">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-full px-3 py-1.5 transition-colors ${
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "text-muted hover:bg-surface-muted hover:text-foreground"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <button
          type="button"
          onClick={() => setIsCartOpen(true)}
          className="relative rounded-full border border-border bg-surface px-4 py-1.5 text-sm font-medium shadow-sm transition-colors hover:bg-surface-muted"
        >
          Cart
          {cartCount > 0 && (
            <span className="absolute -top-1.5 -right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-danger text-xs font-semibold text-white">
              {cartCount}
            </span>
          )}
        </button>
      </div>

      {isCartOpen && <CartDrawer onClose={() => setIsCartOpen(false)} />}
    </header>
  );
}
