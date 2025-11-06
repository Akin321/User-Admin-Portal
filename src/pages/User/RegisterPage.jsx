import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useState } from 'react'
import { register } from '../../features/auth/authSlice'
import { useNavigate } from 'react-router-dom'
import { Link } from 'react-router-dom'

const RegisterPage = () => {
    const [formData,setFormData]=useState({
        name:"",
        email:"",
        password:""
    })
    const {loading}=useSelector((state)=>state.auth);
    const navigate=useNavigate();
    const [localError,setLocalError]=useState({});
    const [error,setError]=useState("");
    const dispatch=useDispatch();

    const handleChange=(e)=>{
        const {name,value}=e.target;
        setFormData({...formData,[name]:value});
        setError("");
        setLocalError((prev)=>({...prev,[name]:""}));
    }

    const validateName = () => {
    let name=formData.name;
    if (!name) return false;
    const regex = /^[A-Za-z].{2,}$/;
    return regex.test(name);
    };

    const validatePassword=()=>{
    return formData.password && formData.password.length >= 5;
    }
    
    const handleSubmit = async (e) => {
    e.preventDefault();
    if(!validateName()){
      setLocalError({"name":"Name must start with a letter and be at least 3 characters long!"});
      return;
  }
  if(!validatePassword()){
    setLocalError({"password":"password must be at least 5 characters long"})
    return;
  }
    try{
        await dispatch(register(formData)).unwrap();
        navigate("/")
    } 
    catch(error){
        setError(error);
    }
    
  };
  return (
    <div className='container d-flex justify-content-center align-items-center vh-100'>
       <div className="card p-4 shadow-lg" style={{ width: "400px" }}>
        <h3 className='text-center mb-4'>Register</h3>
        {error&&<p className='alert alert-danger'>{error}</p>}
        <form onSubmit={handleSubmit}>
            <div className="mb-3">
            <label className="form-label">Full Name</label>
            <input type="text" name="name" className={`form-control ${localError.name ? "is-invalid" : ""}`}
              placeholder="Enter your name" value={formData.name}
              onChange={handleChange} required />
                {localError.name && (
            <div className="invalid-feedback">
              {localError.name}
              </div>
            )}
            </div>

          <div className="mb-3">
            <label className="form-label">Email Address</label>
            <input type="email" name="email" className="form-control"
              placeholder="Enter email" value={formData.email}
              onChange={handleChange} required />
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>
            <input type="password" name="password" 
            className={`form-control ${localError.password? "is-invalid":""}`}
              placeholder="Create password" value={formData.password}
              onChange={handleChange} required />
              {localError.password && (
            <div className="invalid-feedback">
              {localError.password}
              </div>
            )}
          </div>

          <button className="btn btn-success w-100" disabled={loading}>
            {loading ? "Registering..." : "Register"}
          </button>
        </form>

        <p className="mt-3 text-center">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      
       </div>
    </div>
  )
}

export default RegisterPage
