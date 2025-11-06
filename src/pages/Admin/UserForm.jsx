import React, {  useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom'
import { createUser, getUserById, updateUser } from '../../features/user/userSlice';
import { toast } from 'react-toastify';

const UserForm = () => {
  const {id}=useParams();
  const navigate=useNavigate();
  const {userDetails,loading}=useSelector((state)=>state.user);
  const dispatch=useDispatch();
  const [error,setError]=useState("");
  const [localerror,setLocalError]=useState({});
  const [formData,setFormData]=useState({
    name:"",
    email:"",
    role:"USER",
    password:""
  })

  useEffect(()=>{
    if(id){
      dispatch(getUserById(id))
    }
  },[id,dispatch])

   useEffect(() => {
    if (userDetails && id) {
      setFormData({
        name: userDetails.name || '',
        email: userDetails.email || '',
        role: userDetails.role || 'USER',
        password: '' 
      });
    }
  }, [userDetails, id]);



  const handleChange=(e)=>{
   const { name, value } = e.target;
  
  setFormData({ ...formData, [name]: value });

 setError("");
 //to clear specific error of a field
  setLocalError((prev) => ({
    ...prev,
    [name]: ""
  }));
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
  if(!id&&!validatePassword()){
    setLocalError({"password":"password must be at least 5 characters long"})
    return;
  }
  try {
    if (id) {
      await dispatch(updateUser({ id, data: formData })).unwrap();
       toast.success("User updated successfully!");
    } else {
      await dispatch(createUser(formData)).unwrap();
       toast.success("User created successfully!");
    }
    navigate("/admin/dashboard");
  } catch (error) {

    setError(error);
  }
};

  return (
  
    <div className='container mt-5'>
      {error&&<p className='alert alert-danger'>{error}</p>}
      <div className='card shadow-lg p-4'>
        <h3 className='text-center mb-4'>
          {id ? 'Edit User':'Create User'}
        </h3>
        <form onSubmit={handleSubmit}>
          <div className='mb-3'>
            <label className='form-label'>Full Name</label>
            <input type="text" name="name" className={`form-control ${localerror.name ? "is-invalid" : ""}`}
            placeholder='enter full name' value={formData.name} onChange={handleChange} id="" />
            {localerror.name && (
            <div className="invalid-feedback">
              {localerror.name}
              </div>
            )}
          </div>

          <div className="mb-3">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              name="email"
              className="form-control"
              placeholder="Enter email"
              value={formData.email}
              onChange={handleChange}
              
            />
        
          </div>

          {!id && (
            <div className="mb-3">
              <label className="form-label">Password</label>
              <input
                type="password"
                name="password"
                 className={`form-control ${localerror.password ? "is-invalid" : ""}`}
                placeholder="Enter password"
                value={formData.password}
                onChange={handleChange}
                
              />
              {localerror.password && (
              <div className="invalid-feedback">
              {localerror.password}
            </div>
)}
            </div>
          )}

           <div className="mb-3">
            <label className="form-label">Role</label>
            <select
              name="role"
              className="form-select"
              value={formData.role}
              onChange={handleChange}
            >
              <option value="USER">User</option>
              <option value="ADMIN">Admin</option>
            </select>
          </div>
          <div className='d-flex justify-content-between mt-4'>
            <button type='button' className='btn btn-secondary' onClick={() => navigate("/admin/dashboard")}>
            cancel
            </button>
            <button type='submit' className='btn btn-primary' disabled={loading}>
               {loading ? 'Saving...' : id ? 'Update User' : 'Create User'}
            </button>
          </div>

        </form>
      </div>
      
    </div>
  )
}

export default UserForm
