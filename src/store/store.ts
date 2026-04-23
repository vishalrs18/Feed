import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./UsersSlice";
import authReducer from "./AuthSlice";
import postReducer from "./PostsSlice";

const store = configureStore({
  reducer: {
    users: userReducer,
    auth: authReducer,
    posts: postReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store;
