import { configureStore } from "@reduxjs/toolkit";
import { cartSlice } from "./cartSlice.js";
import { apiSlice } from "./apiSlice.js";
export const store = configureStore({
  reducer: {
    cart: cartSlice.reducer,
    [apiSlice.reducerPath]: apiSlice.reducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(apiSlice.middleware)
});
