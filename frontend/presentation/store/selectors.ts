import { RootState } from "./store";

export const selectCartItems = (state: RootState) => state.cart.items;

export const selectCartCount = (state: RootState) =>
  state.cart.items.reduce((sum, item) => sum + item.qty, 0);

export const selectCartTotal = (state: RootState) =>
  state.cart.items.reduce((sum, item) => sum + item.qty * item.price, 0);

export const selectCartQtyForProduct = (productId: number) => (state: RootState) =>
  state.cart.items.find((item) => item.productId === productId)?.qty ?? 0;
