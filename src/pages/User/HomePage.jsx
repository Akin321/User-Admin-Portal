import React from "react";
import { useDispatch } from "react-redux";
import { logout } from "../../features/auth/authSlice";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useState } from "react";

const HomePage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [showLogoutModal, setShowLogoutModal] = useState(false);





const openLogoutModal = () => setShowLogoutModal(true);
const closeLogoutModal = () => setShowLogoutModal(false);


  const handleLogout = async () => {
    try {
      await dispatch(logout()).unwrap();
      toast.success("Logged out successfully!");
      navigate("/login"); 
    } catch (error) {
      toast.error(error || "Logout failed!");
    }
  };

  return (
    <>
      {showLogoutModal && (
    <div className="modal fade show" style={{ display: "block" }}>
      <div className="modal-dialog modal-dialog-top">
        <div className="modal-content">
          
          <div className="modal-header">
            <h5 className="modal-title">Confirm Logout</h5>
            <button type="button" className="btn-close" onClick={closeLogoutModal}></button>
          </div>

          <div className="modal-body">
            Are you sure you want to logout?
          </div>

          <div className="modal-footer">
            <button className="btn btn-secondary" onClick={closeLogoutModal}>
              Cancel
            </button>
            <button className="btn btn-danger" onClick={handleLogout}>
              Yes, Logout
            </button>
          </div>

        </div>
      </div>
    </div>
  )}

  <div className="container py-5"> <div className="d-flex justify-content-between align-items-center mb-4"> <h2>Welcome to Home Page</h2> 
  <button className="btn btn-danger" onClick={openLogoutModal}> Logout </button> </div> 
  <div className="card shadow-sm p-4"> 
    <h4>User Dashboard</h4> <p>Here you will find user-specific content and updates.</p> 
    <button className="btn btn-primary mt-3" onClick={() => navigate("/profile")} > Go to Profile </button> </div> <div className="mt-5"> <h5>Static Content Example:</h5> <ul> <li>Personalized Recommendations</li>
     <li>Upcoming Features</li> <li>Support & Resources</li> </ul> </div> </div>
    </>
  );
};

export default HomePage;
