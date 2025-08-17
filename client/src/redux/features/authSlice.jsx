import { createSlice } from "@reduxjs/toolkit";
import {authAction, getCurrentUser} from "./authAction";
import {authRegister} from './authAction'

const token=localStorage.getItem('token')?localStorage.getItem('token'):null

const authSlice=createSlice({
    name:'auth',
    initialState:{
        loading:false,
        user: JSON.parse(localStorage.getItem("user")) || null,
        token,
        error:null
    },
    reducers:{},
    extraReducers: (builder) => {
        // LOGIN
        builder.addCase(authAction.pending, (state) => {
          state.loading = true;
          state.error = null;
        });
        builder.addCase(authAction.fulfilled, (state, { payload }) => {
          state.loading = false;
          state.user = payload?.existingUser || payload?.user || null;
          state.token = payload?.token || state.token;
        });
        builder.addCase(authAction.rejected, (state, { payload }) => {
          state.loading = false;
          state.error = payload;
        });
      
        // REGISTER
        builder.addCase(authRegister.pending, (state) => {
          state.loading = true;
          state.error = null;
        });
        builder.addCase(authRegister.fulfilled, (state, { payload }) => {
          state.loading = false;
          state.user = payload?.existingUser || payload?.user || null;
          state.token = payload?.token || state.token;
        });
        builder.addCase(authRegister.rejected, (state, { payload }) => {
          state.loading = false;
          state.error = payload;
        });
      
        // CURRENT USER
        builder.addCase(getCurrentUser.pending, (state) => {
          state.loading = true;
          state.error = null;
        });
        builder.addCase(getCurrentUser.fulfilled, (state, { payload }) => {
          state.loading = false;
          state.user = payload?.user || state.user;
          if (payload?.user) {
            localStorage.setItem("user", JSON.stringify(payload.user));
          }
        });
        builder.addCase(getCurrentUser.rejected, (state, { payload }) => {
          state.loading = false;
          state.error = payload;
        });
      },      
})

export default authSlice