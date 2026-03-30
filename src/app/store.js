import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "../features/counter/counterSlice.js";
import likedislikeReducer from '../features/likesdislikes/likesdislikesSlice.js';
import commentReducer from '../features/comments/commentsSlice.js';
import { todolistApi } from '../services/todolist.js';
import { productsApi } from '../services/products.js';
import { recipesApi } from '../services/recipesApi.js';

export const store = configureStore({
  reducer: {
    counterReducer,
    likedislikeReducer,
    commentReducer,
    [todolistApi.reducerPath]: todolistApi.reducer,
    [productsApi.reducerPath]: productsApi.reducer,
    [recipesApi.reducerPath]: recipesApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(todolistApi.middleware, productsApi.middleware, recipesApi.middleware),
    // getDefaultMiddleware().concat(productsApi.middleware),
});