import { createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { createAppAsyncThunk } from "../../app/withTypes";
import type { Product, RequestStatus } from "../../types";

const BASE = "https://dummyjson.com";

export const fetchProducts = createAppAsyncThunk(
  "products/fetch",

  async (_: void, { rejectWithValue }) => {
    try {
      const res = await axios.get<{ products: Product[] }>(
        `${BASE}/products?limit=4&select=title,price`,
      );
      return res.data.products;
    } catch (err) {
      if (axios.isAxiosError(err)) return rejectWithValue(err.message);
      throw err;
    }
  },
  {
    condition: (_, { getState }) => {
      const { status } = getState().products;
      return status === "idle" || status === "rejected";
    },
  },
);

export const addProduct = createAppAsyncThunk(
  "products/add",

  async (input: { title: string; price: number }, { rejectWithValue }) => {
    try {
      const res = await axios.post<Product>(`${BASE}/products/add`, input);
      return { ...res.data, id: Date.now(), isLocal: true };
    } catch (err) {
      if (axios.isAxiosError(err)) return rejectWithValue(err.message);
      throw err;
    }
  },
);

interface ProductState {
  items: Product[];
  status: RequestStatus;
  error: string | null;
  addingTitle: string | null;
}
const initialState: ProductState = {
  items: [],
  status: "idle",
  error: null,
  addingTitle: null,
};

const productsSlice = createSlice({
  name: "products",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = "pending";
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = "rejected";
        state.error =
          action.payload ?? action.error.message ?? "something went wrong";
      })
      .addCase(addProduct.pending, (state, action) => {
        state.addingTitle = action.meta.arg.title;
      })
      .addCase(addProduct.fulfilled, (state, action) => {
        state.addingTitle = null;
        state.items.unshift(action.payload);
      })
      .addCase(addProduct.rejected, (state) => {
        state.addingTitle = null;
      });
  },
});

export default productsSlice.reducer;
