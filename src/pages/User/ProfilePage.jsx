import React, { useState,useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { ToastContainer } from 'react-toastify';
import { getProfile } from '../../features/user/userSlice';
import { toast } from 'react-toastify';
import { Spinner } from 'react-bootstrap';
import { uploadImage } from '../../features/user/userSlice';
import { updateProfile } from '../../features/user/userSlice';
import ChangePassword from './changePassword';
const ProfilePage = () => {
    
    const [name, setName] = useState( "");
    const {profile,loading}=useSelector((state)=>state.user);
    const [email,setEmail] = useState( ""); // Email cannot be changed
    const [selectedImage, setSelectedImage] = useState(null);
     const [preview, setPreview] = useState(null);
    const dispatch=useDispatch();
    const [showModal, setShowModal] = useState(false);

const openModal = () => setShowModal(true);
const closeModal = () => setShowModal(false);


useEffect(() => {
  dispatch(getProfile())
    .unwrap()
    .catch((error) => {
      toast.error(error || "Failed to load profile");
    });
}, [dispatch]);


    useEffect(() => {
    if (profile) {
      setName(profile.name || "");
      setEmail(profile.email || "");
      setPreview(
        profile?.profileImage
            ? `http://localhost:8088/profile-images/${profile.profileImage}`
            : "/default-profile.png"
        );
    }

  }, [profile]);
const handleUpdate = async (e) => {
  e.preventDefault();
  
  try {
    await dispatch(updateProfile({ name })).unwrap();
    toast.success("Profile updated successfully!");
  } catch (error) {
    toast.error(error|| "Error updating profile");
  }
};


   const handleImageChange = (e) => {
    const file = e.target.files[0];
    const allowedTypes = ["image/jpeg", "image/png", "image/jpg", "image/webp"];

    if (!allowedTypes.includes(file.type)) {
        toast.error("Only JPG, PNG, and WEBP image files are allowed!");
        return;
        }

    setSelectedImage(file);
    setPreview(URL.createObjectURL(file));
  };

    const handleImageUpload = () => {
    if (!selectedImage) return;

    const formData = new FormData();
    formData.append("file", selectedImage);
    return dispatch(uploadImage(formData))
    .unwrap()
    .then(() => {
        toast.success("Profile image updated successfully!");
    })
    .catch((error) => {
        toast.error(error || "Failed to upload image");
    });

  
  };

  return (
    <div className="container py-5" style={{ maxWidth: "600px" }}>
        <ChangePassword  showModal={showModal} closeModal={closeModal}/>
        <h3 className="text-center mb-4">My Profile</h3>
         {loading && <Spinner animation="border" className="d-flex mx-auto" />}
     
           <div className="text-center mb-4">
            <img 
            src={preview}
            alt="Profile"
            className="rounded-circle mb-3"
            width="120"
            height="120"
            style={{ objectFit: "cover" }}
            />
            <input type="file" className="form-control mt-2"  onChange={handleImageChange} />
            <button className="btn btn-secondary btn-sm mt-2" onClick={handleImageUpload}>
            Update Image
            </button>
        </div>

            <div className='mb-3'>
                <label className='form-label fw-semibold'>Name</label>
                <input type="text" className='form-control' value={name} onChange={(e)=>setName(e.target.value)} 
                required/>
            </div>

            <div className="mb-3">
                <label className="form-label fw-semibold">Email</label>
                <input
                    type="email"
                    disabled
                    className="form-control bg-light"
                    value={email}
                />
            </div>

           

            <button type='submit' className='btn btn-primary w-100' onClick={handleUpdate} >
                Save Changes
            </button>

            <button
            type="button"
            className="btn btn-warning w-100 mt-3"
            data-bs-toggle="modal"
            data-bs-target="#passwordModal"
            onClick={openModal}
            >
            Change Password
            </button>



      
    </div>
  )
}

export default ProfilePage
