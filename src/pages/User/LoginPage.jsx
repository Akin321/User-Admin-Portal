import React from 'react'
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { login } from '../../features/auth/authSlice';


const LoginPage = () => {
    const [formData,setFormData]=useState({email:"",password:""});
    const dispatch=useDispatch();
    const navigate=useNavigate();
    const {loading}=useSelector((state)=>state.auth);
    const [error,setError]=useState("");
    const handleChange=(e)=>{
        const {name,value}=e.target;
        setFormData({...formData,[name]:value});
    }
    const handleSubmit=async(e)=>{
        e.preventDefault();
        try{
            await dispatch(login(formData)).unwrap();
            navigate("/");
        }
        catch(error)
        {
            setError(error)
        }
    }
  return (
    <div className='container d-flex justify-content-center align-items-center vh-100'>
        <div className="card p-4 shadow-lg" style={{ width: "400px" }}>
            <h3 className="text-center mb-4">Login</h3>
            {error && <p class="text-danger text-center mb-3"> {error}</p>}
            <form onSubmit={handleSubmit}>
                <div className='mb-3'>
                    <label className='form-label'>Email</label>
                    <input type="email" name="email" className='form-control'
                    placeholder='enter email' value={formData.email} onChange={handleChange} required />
                </div>
                <div className='mb-3'>
                    <label className='form-label'>Password</label>
                    <input type="password" name="password" className='form-control'
                    placeholder='enter password' value={formData.password} onChange={handleChange} required />
                </div>
                <button type="submit" className='btn btn-primary w-100' disabled={loading}>
                    {loading?"Logging in...":"Login"}
                </button>
            </form>
            <p className='mt-3 text-center'>
                 Don’t have an account? <Link to="/register">Register</Link>
            </p>
        </div>
      
    </div>
  )
}

export default LoginPage
