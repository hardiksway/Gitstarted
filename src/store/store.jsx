import { configureStore } from "@reduxjs/toolkit";
import appReducer, { increment } from "./reducers/appReducer";
export const store = configureStore({
  reducer: {
    increment: appReducer,
  },
});
