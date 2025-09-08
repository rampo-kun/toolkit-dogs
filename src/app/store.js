import { configureStore } from "@reduxjs/toolkit";
import { postsApi } from "../features/posts/postsApi";
import { dogApi } from "../features/dogs/dogApi";

export const store = configureStore({
  reducer: {
    [postsApi.reducerPath]: postsApi.reducer,
    [dogApi.reducerPath]: dogApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware()
      .concat(postsApi.middleware)
      .concat(dogApi.middleware),
});
