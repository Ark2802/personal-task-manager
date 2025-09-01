import { configureStore } from "@reduxjs/toolkit";
import authSlice from "./slices/authSlice";
import tasksSlice from "./slices/tasksSlice";

export const store = configureStore({
  reducer: {
    auth: authSlice,
    tasks: tasksSlice,
  },
});

export default store;
