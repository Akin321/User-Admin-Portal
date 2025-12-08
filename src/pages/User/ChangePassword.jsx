import React, { useEffect } from 'react'
import { toast } from 'react-toastify';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { updatePassword } from '../../features/user/userSlice';
import { Modal } from 'react-bootstrap';

const ChangePassword = ({ showModal, closeModal }) => {
    const [currentPassword, setCurrentPassword] = useState("");
    const dispatch=useDispatch();
const [newPassword, setNewPassword] = useState("");
const [confirmPassword, setConfirmPassword] = useState("");
const [error,setError]=useState({});

useEffect(()=>{
  setError({});
},[closeModal])


const handleChangePassword = async () => {
  setError({});
  if(!currentPassword){
    setError({"currentPassword":"This field cannot be empty"});
    return;
  }
  if(!newPassword){
    setError({"newPassword":"This field cannot be empty"});
    return;
  }
    if(!confirmPassword){
    setError({"confirmPassword":"This field cannot be empty"});
    return;
  }
 if ( newPassword !== confirmPassword) {
  setError({"confirmPassword":"New password and confirm password must match"})
  return;
}


  try {
    await dispatch(updatePassword({ currentPassword, newPassword })).unwrap();
    toast.success("Password updated successfully!");
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
    setError({});
    closeModal();
  } catch (error) {
    toast.error(error || "Failed to update password");
  }
};


  return (
    <div className="modal fade" id="passwordModal" tabIndex="-1">
        <Modal show={showModal} onHide={closeModal}>
        <Modal.Header closeButton>
            <Modal.Title>Update Password</Modal.Title>
        </Modal.Header>

        <Modal.Body>
            <div className="mb-3">
            <label className="form-label">Current Password</label>
            <input type="password" className={`form-control ${error.currentPassword?"is-invalid":""}`} name="currentPassword" onChange={(e)=>setCurrentPassword(e.target.value)} />
            {error.currentPassword&&(
              <div className='invalid-feedback'>
                  {error.currentPassword}
              </div>
            )}
            </div>

            <div className="mb-3">
            <label className="form-label">New Password</label>
            <input type="password" className={`form-control ${error.newPassword?"is-invalid":""}`} name="newPassword" onChange={(e)=>setNewPassword(e.target.value)}/>
            {error.newPassword&&(
              <div className='invalid-feedback'>
                {error.newPassword}
              </div>
            )}
            </div>

            <div className="mb-3">
            <label className="form-label">Confirm New Password</label>
            <input type="password" className={`form-control ${error.confirmPassword?"is-invalid":""}`}  onChange={(e)=>setConfirmPassword(e.target.value)} name="confirmPassword"/>
            {error.confirmPassword&&(
              <div className='invalid-feedback'>
                {error.confirmPassword}
              </div>
            )}
            </div>
        </Modal.Body>

        <Modal.Footer>
            <button className="btn btn-secondary" onClick={closeModal}>
            Close
            </button>
            <button className="btn btn-primary" onClick={handleChangePassword}>
            Update Password
            </button>
        </Modal.Footer>
        </Modal>

    </div>


  )
}

export default ChangePassword
