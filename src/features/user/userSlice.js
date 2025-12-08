import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import userService from "./userService";


export const   getProfile = createAsyncThunk(
  "user/getProfile",
  async (_, thunkAPI) => {
    try {
      return await userService.getProfile();
    } catch (err) {
      console.log(err);
      return thunkAPI.rejectWithValue(err.response?.data.message || "Error fetching profile");
    }
  }
);

export const updateProfile = createAsyncThunk(
  "user/updateProfile",
  async (data, thunkAPI) => {
    try {
      return await userService.updateProfile(data);
    } catch (err) {
   
      return thunkAPI.rejectWithValue( err.response?.data?.message||"Error updating profile");
    }
  }
);

export const updatePassword = createAsyncThunk(
  "user/updatePassword",
  async ({ currentPassword, newPassword }, thunkAPI) => {
    try {
      const res = await userService.updatePassword(currentPassword,newPassword);
      return res.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data?.message || "Error updating password");
    }
  }
);


export const uploadImage = createAsyncThunk(
  "user/uploadImage",
  async (formData, thunkAPI) => {
    try {
      return await userService.uploadImage(formData);
    } catch (err) {
          console.log(err);
      return thunkAPI.rejectWithValue(err.response?.data.message || "Error uploading image");
    }
  }
);

// 🧑‍💼 ADMIN THUNKS


export const getAllUsers = createAsyncThunk(
  "user/getAllUsers",
  async ({ search ="", page = 0 }, thunkAPI) => {
    try {
      return await userService.getAllUsers(search,page);
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || "Error fetching users");
    }
  }
);

export const getUserById=createAsyncThunk(
  "user/getUserById",
  async(id,thunkAPI)=>{
    try{
      return await userService.getUserById(id);
    }
    catch(error){
      return thunkAPI.rejectWithValue(error.response?.data || "Error fetching user");
    }
  }
)

export const createUser = createAsyncThunk(
  "user/createUser",
  async (data, thunkAPI) => {
    try {
      return await userService.createUser(data);
    } catch (err) {
      console.log(err);
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || "Failed to create user"
      );  
    }
  }
);

export const updateUser = createAsyncThunk(
  "user/updateUser",
  async ({ id, data }, thunkAPI) => {
    try {
      return await userService.updateUser(id, data);
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data.message || "Error updating user");
    }
  }
);

export const deleteUser = createAsyncThunk(
  "user/deleteUser",
  async (id, thunkAPI) => {
    try {
      await userService.deleteUser(id);
      return id; // Return id to remove from list
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data || "Error deleting user");
    }
  }
);






const initialState = {
  profile: null,       
  users: [],      
  page:0,
  totalPage:0,    
  userDetails:null,      
  loading: false,
  error: null,
  success: false,
};

//slice

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    resetUserState: (state) => {
      state.loading = false;
      state.error = null;
      state.success = false;
    },
    setPage:(state,action)=>{
      console.log(action.payload);
      state.page=action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      // ---------------- USER SIDE ----------------
      .addCase(getProfile.pending, (state) => {
        state.loading = true;
      })
      .addCase(getProfile.fulfilled, (state, action) => {
        state.loading = false;
 
        state.profile = action.payload;
      })
      .addCase(getProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      .addCase(updateProfile.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.profile = action.payload;
        state.success = true;
      })
      .addCase(updateProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

    

      // ADMIN SIDE 
      .addCase(getAllUsers.pending, (state) => {
        state.loading = true;
      })
      .addCase(getAllUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload.content;
        state.page=action.payload.number;
        state.totalPage=action.payload.totalPages;
      })
      .addCase(getAllUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(getUserById.fulfilled,(state,action)=>{
        state.userDetails=action.payload;
      })
      
      .addCase(createUser.pending,(state)=>{
        state.loading=true;
      })

      .addCase(createUser.fulfilled, (state, action) => {
        state.users.push(action.payload);
      })

      .addCase(createUser.rejected,(state)=>{
        state.loading=false;
      })

      .addCase(updateUser.fulfilled, (state, action) => {
        const index = state.users.findIndex(u => u.id === action.payload.id);
        if (index !== -1) state.users[index] = action.payload;
      })

      .addCase(deleteUser.fulfilled, (state, action) => {
        state.users = state.users.filter(u => u.id !== action.payload);
      });
  },
});

export const { resetUserState,setPage } = userSlice.actions;
export default userSlice.reducer;