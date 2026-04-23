import {
  createAsyncThunk,
  createSlice,
  //   type PayloadAction,
} from "@reduxjs/toolkit";

type AuthState = {
  isAuthenticated: boolean;
  user: string | null;
  isPending: boolean;
  error: string | null;
  userId: number | null;
};

export const isValidUser = createAsyncThunk(
  "auth/isValidUser",
  async (
    { username, password }: { username: string; password: string },
    { getState },
  ) => {
    const state = getState() as {
      users: {
        users: { username: string; password: string; userId: number }[];
      };
    };

    return new Promise<{ username: string; userId: number }>(
      (resolve, reject) => {
        setTimeout(() => {
          const userExists = state.users.users.find(
            (user) => user.username === username,
          );
          if (!userExists) {
            reject(new Error("Invalid username or password"));
          } else if (userExists.password !== password) {
            reject(new Error("Invalid username or password"));
          } else {
            resolve({
              username: userExists.username,
              userId: userExists.userId,
            });
          }
        }, 1000);
      },
    );
  },
);

const authSlice = createSlice({
  name: "auth",
  initialState: {
    isAuthenticated: false,
    user: null,
    userId: null,
    isPending: false,
    error: null,
  } as AuthState,
  reducers: {
    logout: (state) => {
      state.isAuthenticated = false;
      state.user = null;
      state.userId = null;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(isValidUser.pending, (state) => {
      state.isPending = true;
      state.error = null;
    });
    builder.addCase(isValidUser.fulfilled, (state, action) => {
      state.isPending = false;
      state.isAuthenticated = true;
      state.user = action.payload.username;
      state.userId = action.payload.userId;
      state.error = null;
    });
    builder.addCase(isValidUser.rejected, (state, action) => {
      state.isPending = false;
      state.error = action.error.message || "Invalid username or password";
    });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
