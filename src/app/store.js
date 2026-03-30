import { configureStore } from "@reduxjs/toolkit";
import { studentformApi } from "../services/studentformApi";

export const store = configureStore({
  reducer: {
    [studentformApi.reducerPath]: studentformApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(studentformApi.middleware),
    // getDefaultMiddleware().concat(productsApi.middleware),
});