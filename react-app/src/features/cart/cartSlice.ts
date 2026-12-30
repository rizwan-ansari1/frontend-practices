import { createSlice, nanoid, current } from "@reduxjs/toolkit";
import { RootState } from "../../app/store";
import type { CartItem, Product } from "../../types";
import type { PayloadAction } from "@reduxjs/toolkit";

const initialState: { items: CartItem[] } = { items: [] };

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: {
      reducer(state, action: PayloadAction<CartItem>) {
        const found = state.items.find(
          (i) => i.productId === action.payload.productId,
        );
        if (found) {
          found.quantity += 1;
        } else {
          state.items.push(action.payload);
        }
      },
      prepare(product: Product) {
        return {
          payload: {
            lineId: nanoid(),
            productId: product.id,
            title: product.title,
            price: product.price,
            quantity: 1,
          },
        };
      },
    },
    decrease(state, action: PayloadAction<string>) {
      const found = state.items.find((i) => i.lineId === action.payload);
      if (!found) return;
      if (found.quantity > 1) {
        found.quantity -= 1;
      } else {
        state.items = state.items.filter((i) => i.lineId !== action.payload);
      }
      console.log(current(state));
    },
    clearCart() {
      return initialState;
    },
  },
});

export const { addToCart, decrease, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
export const selectCartItems = (state: RootState) => state.cart.items;
export const selectCartTotal = (state: RootState) =>
  state.cart.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
