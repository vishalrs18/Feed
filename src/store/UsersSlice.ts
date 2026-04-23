import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

// interface UserAction {
//   type: Extract<AuthType, "signup">;
//   payload: User;
// }

interface User {
  username: string;
  password: string;
  name?: string;
  userId: number;
}

interface UserState {
  users: User[];
  isPending: boolean;
  error: string | null;
  isSuccess: boolean;
}

export const userSignUp = createAsyncThunk(
  "users/userSignUp",
  async ({ name, username, password }: Omit<User, "userId">) => {
    console.log({ name, username, password }, "__payload");
    return new Promise<Omit<User, "userId">>((resolve) => {
      setTimeout(() => {
        resolve({ username, password, name });
      }, 1000);
    });
  },
);

const UserSlice = createSlice({
  name: "users",
  initialState: {
    users: [],
    isPending: false,
    error: null,
    isSuccess: false,
  } as UserState,
  reducers: {
    users: (state, action) => {
      switch (action.payload.type) {
        case "resetSuccess":
          state.isSuccess = false;
          return state;
        default:
          return state;
      }
    },
  },
  extraReducers: (builder) => {
    builder.addCase(userSignUp.fulfilled, (state, action) => {
      const newId = state.users.length + 1;
      state.users.push({ ...action.payload, userId: newId });
      state.isPending = false;
      state.error = null;
      state.isSuccess = true;
    });
    builder.addCase(userSignUp.rejected, (state, action) => {
      state.isPending = false;
      state.error = action.error.message || "Failed to add user";
      state.isSuccess = false;
    });
    builder.addCase(userSignUp.pending, (state) => {
      state.isPending = true;
      state.error = null;
      state.isSuccess = false;
    });
  },
});

export const { users } = UserSlice.actions;
export default UserSlice.reducer;
