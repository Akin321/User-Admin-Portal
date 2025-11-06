import React from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { login } from '../../features/auth/authSlice';
import { useState } from 'react';


const AdminLoginPage = () => {
    const [formData,setFormData]=useState({email:"",password:""});
    const [Localerror,setError]=useState("");
    const dispatch=useDispatch();
    const {loading}=useSelector((state)=>state.auth);
    const navigate=useNavigate();

    const handleChange=(e)=>{
        setFormData({...formData,[e.target.name]:e.target.value});
    }
    const handleSubmit=async(e)=>{
        e.preventDefault();
        setError("");
        try{
            const result=await dispatch(login(formData)).unwrap();
            if(result.role==="ADMIN"){
                navigate("/admin/dashboard");
            }
            else{
                setError("invalid credential");
            }
        }
        catch(err){
            setError(err);
        }

        
    }


  return (
    <div className='d-flex justify-content-center align-items-center vh-100 bg-light'>
        <form onSubmit={handleSubmit} className="bg-white w-25 shadow  p-4 rounded ">
             <h2 className="fs-3 fw-semibold mb-4 text-center">Admin Login</h2>

            {Localerror && <p class="text-danger text-center mb-3"> {Localerror}</p>}

            <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="form-control w-100 border p-2 mb-4 rounded-3"
          required
        />

          <input
          type="password"
          name="password"
          placeholder="password"
          value={formData.password}
          onChange={handleChange}
          className="form-control w-100 border p-2 mb-4 rounded-3"
          required
        />

        <button
          type="submit"
          className="btn btn-primary w-100 py-2 rounded-3"
        >
          {loading?"Logging in...":"Login"}
        </button>

        </form>
    </div>
  )
}

export default AdminLoginPage
