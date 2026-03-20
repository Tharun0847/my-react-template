import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "../features/counter/counterSlice.js";
import todoReducer from '../features/todolist/todolistSlice.js';
import likedislikeReducer from '../features/likesdislikes/likesdislikesSlice.js';

export const store = configureStore({
  reducer: {
    counterReducer,
    todoReducer,
    likedislikeReducer,
  }
});