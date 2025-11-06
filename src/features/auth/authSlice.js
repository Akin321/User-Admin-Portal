import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import authService from "./authService";

const token=localStorage.getItem("token");
const role=localStorage.getItem("role");

const initialState={
    user:null,
    token,
    role,
    loading:false,
    error:null
}
/*the function is called when you dispatch an action it contains a type prefix name for action as first param
and a function for that returns payload which will be passed to reducers */
export const login=createAsyncThunk("auth/login",async(userData,thunkApi)=>{
    try{
        return await authService.login(userData);
    }
    catch(err){
   
       return thunkApi.rejectWithValue(err.response?.data?.message || "Something Went Wrong");
    }
})

export const register=createAsyncThunk("auth/register",async(userData,thunkApi)=>{
    try{
        return await authService.register(userData);
    }
    catch(err){
        return thunkApi.rejectWithValue(err.response.data.message||"Something Went Wrong");
    }
})

export const authSlice=createSlice({
    name:"auth",
    initialState,
    reducers:{
        logout:(state)=>{
            authService.logout();
            state.user=null;
            state.error=null;
            state.token=null;
            state.role=null;
        }
    },
    extraReducers:(builder)=>{
        builder
        .addCase(login.pending,(state)=>{state.loading=true;})
        .addCase(login.fulfilled,(state,action)=>{
            state.loading=false;
            state.token=action.payload.token;
            state.role=action.payload.role;
        })
        .addCase(login.rejected,(state,action)=>{
            state.loading=false;
            state.error=action.payload;
        })
        .addCase(register.pending,(state)=>{state.loading=true;})
        .addCase(register.fulfilled,(state)=>{
            state.loading=false;
        })
        .addCase(register.rejected,(state,action)=>{
            state.loading=false;
            state.error=action.payload;
        })
    }
})

export const {logout}=authSlice.actions;
export default authSlice.reducer;