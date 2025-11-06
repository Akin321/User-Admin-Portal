import React from 'react'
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




const handleChangePassword = async () => {
 if (!newPassword || !confirmPassword || newPassword !== confirmPassword) {
  toast.error("New password and confirm password must match and cannot be empty");
  return;
}


  try {
    await dispatch(updatePassword({ currentPassword, newPassword })).unwrap();
    toast.success("Password updated successfully!");
    setCurrentPassword("");
    setNewPassword("");
    setConfirmPassword("");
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
            <input type="password" className="form-control" name="currentPassword" onChange={(e)=>setCurrentPassword(e.target.value)} />
            </div>

            <div className="mb-3">
            <label className="form-label">New Password</label>
            <input type="password" className="form-control" name="newPassword" onChange={(e)=>setNewPassword(e.target.value)}/>
            </div>

            <div className="mb-3">
            <label className="form-label">Confirm New Password</label>
            <input type="password" className="form-control"  onChange={(e)=>setConfirmPassword(e.target.value)} name="confirmPassword"/>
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
