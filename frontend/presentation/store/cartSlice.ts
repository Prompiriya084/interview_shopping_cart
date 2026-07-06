import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { CartItem } from "../../domain/entities/CartItem";
import { Product } from "../../domain/entities/Product";

interface CartState {
  items: CartItem[];
}

const initialState: CartState = {
  items: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addItem: (state, action: PayloadAction<Product>) => {
      const product = action.payload;
      const existing = state.items.find((item) => item.productId === product.id);

      if (existing) {
        if (existing.qty < existing.maxQty) {
          existing.qty += 1;
        }
        return;
      }

      if (product.qty > 0) {
        state.items.push({
          productId: product.id,
          name: product.name,
          price: product.price,
          qty: 1,
          maxQty: product.qty,
        });
      }
    },
    incrementItem: (state, action: PayloadAction<number>) => {
      const item = state.items.find((i) => i.productId === action.payload);
      if (item && item.qty < item.maxQty) {
        item.qty += 1;
      }
    },
    decrementItem: (state, action: PayloadAction<number>) => {
      const item = state.items.find((i) => i.productId === action.payload);
      if (!item) return;

      if (item.qty <= 1) {
        state.items = state.items.filter((i) => i.productId !== action.payload);
      } else {
        item.qty -= 1;
      }
    },
    removeItem: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter((i) => i.productId !== action.payload);
    },
    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const { addItem, incrementItem, decrementItem, removeItem, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
