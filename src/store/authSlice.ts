import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { api } from "../api/mockApi";
import type { AuthState } from "../types";

const persisted = localStorage.getItem("auth");
const initialState: AuthState = persisted
  ? JSON.parse(persisted)
  : { isLoggedIn: false, user: null, loading: false, error: null };

export const login = createAsyncThunk(
  "auth/login",
  async ({ email, password }: { email: string; password: string }) => {
    const result = await api.login(email, password);
    return result;
  },
);

export const logout = createAsyncThunk("auth/logout", async () => {
  return true;
});

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.isLoggedIn = true;
        if (action.payload) {
          state.user = { email: action.payload.email };
          localStorage.setItem("auth", JSON.stringify(state));
        }
      })
      .addCase(login.rejected, (state) => {
        state.loading = false;
        state.error = "Invalid credentials or network issue";
      })
      .addCase(logout.fulfilled, (state) => {
        state.isLoggedIn = false;
        state.user = null;
        state.loading = false;
        state.error = null;
        localStorage.removeItem("auth");
      });
  },
});

export default authSlice.reducer;
