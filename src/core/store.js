import { configureStore } from "@reduxjs/toolkit";
import postReducer from "../domain/postSlice";

export const store = configureStore({
  reducer: {
    posts: postReducer
  }
});