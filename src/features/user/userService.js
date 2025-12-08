

import axiosInstance from "../../api/axiosInstance"

const getProfile=async()=>{
    const res=await axiosInstance.get("/users/profile");
    return res.data;
}

const updateProfile=async(data)=>{
    const res=await axiosInstance.put("/users/edit",data);
    return res.data;
}

const uploadImage = async (formData) => {
  const res = await axiosInstance.post("/users/profile/upload", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return res.data;
};

const updatePassword=async(currentPassword,newPassword)=>{
  const res = await axiosInstance.put("/users/profile/update-password", {
        currentPassword,
        newPassword,
      });
      return res.data;
}





const getAllUsers = async (search ,page) => {
  const res = await axiosInstance.get(`/admin/users?pageNo=${page}&search=${search}`);
  return res.data;
};



const getUserById=async(id)=>{
  const res=await axiosInstance.get(`/admin/edit-users/${id}`);
  return res.data;
}
const createUser=async(data)=>{
    const res=await axiosInstance.post("/admin/users",data);
    return res.data;
}

const updateUser=async(id,data)=>{
    const res=await axiosInstance.put(`/admin/users/${id}`,data);
    return res.data;
}

const deleteUser = async (id) => {
  const res = await axiosInstance.delete(`/admin/users/${id}`);
  return res.data;
};

export default {getProfile,updateProfile,getAllUsers,updatePassword,createUser,updateUser,deleteUser,getUserById,uploadImage};