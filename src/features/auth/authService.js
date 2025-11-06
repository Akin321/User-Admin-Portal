import axiosInstance from "../../api/axiosInstance"


const register=async(userData)=>{
    const res=await axiosInstance.post("/auth/register",userData);
       if(res.data.token){
        localStorage.setItem("token",res.data.token);
        localStorage.setItem("role",res.data.role);
    }
    return res.data;
};

const login=async(userData)=>{
    const res=await axiosInstance.post("/auth/login",userData);
    if(res.data.token){
        localStorage.setItem("token",res.data.token);
        localStorage.setItem("role",res.data.role);
    }
    return res.data
}
const logout=()=>{
    localStorage.removeItem("token");
    localStorage.removeItem("role");
}

export default {login,register,logout};