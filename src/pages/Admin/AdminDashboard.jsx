import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { getAllUsers } from '../../features/user/userSlice';
import { deleteUser } from '../../features/user/userSlice';
import { Modal,Button } from 'react-bootstrap';
import { logout } from '../../features/auth/authSlice';
import { toast } from 'react-toastify';
import { setPage } from '../../features/user/userSlice';

const AdminDashboard = () => {
  const [search,setSearch]=useState("");
  const {loading,users}=useSelector((state)=>state.user)
  const {page,totalPage}=useSelector((state)=>state.user);
  const dispatch=useDispatch();
  const navigate=useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [modalAction, setModalAction] = useState("");
  const [selectedUserId, setSelectedUserId] = useState(null);

  const openModal = () => {
    setShowModal(true);
  };

  const closeModal = () => {
    setSelectedUserId(null);
    setModalAction(null);
    setShowModal(false);
  };

  const confirmDelete = () => {
    dispatch(deleteUser(selectedUserId));
    closeModal();
  };

  useEffect(()=>{
    dispatch(getAllUsers({search,page}));
   
  },[dispatch,page])

const handleLogout = async () => {
  try {
    await dispatch(logout());
    toast.success("Logged out successfully!");
    navigate("/admin/login");
  } catch (error) {
    toast.error(error || "Logout failed!");
  }
};


  return (
    <>
      <Modal show={showModal} onHide={closeModal}>
    <Modal.Header closeButton>
      <Modal.Title>{modalAction === "logout" ? "Confirm Logout" : "Warning"}</Modal.Title>
    </Modal.Header>
    <Modal.Body>
      {modalAction === "logout"
      ? "Are you sure you want to logout?"
      : "Are you sure you want to delete this user?"}
    </Modal.Body>
    <Modal.Footer>
      <Button variant="secondary" onClick={closeModal}>
        Cancel
      </Button>
        <Button
      variant={modalAction === "logout" ? "warning" : "danger"}
      onClick={() => {
        if (modalAction === "logout") {
          handleLogout();
        } else {
          confirmDelete(); // already existing function
        }
      }}
    >
      {modalAction === "logout" ? "Logout" : "Delete"}
    </Button>
    </Modal.Footer>
  </Modal>
    <div className='container mt-5'>
      <div className='d-flex justify-content-between align-items-center mb-4'>
        <h2>Admin Dashboard</h2>
        <div  className='d-flex gap-2'>
        <button className='btn btn-success'  onClick={() => navigate("/admin/create-user")}>
           + Create User
        </button>

         <button
        className='btn btn-danger'
        onClick={() => {
           setModalAction("logout");
          setShowModal(true);
        }}
      >
        Logout
      </button>

      </div>
      </div>
      <div className='input-group mb-4'>
        <input type="text" className='form-control' 
        placeholder='search by name or email' value={search} onChange={(e)=>setSearch(e.target.value)} />
        <button className='btn btn-primary' onClick={()=>dispatch(getAllUsers(search,page))}>Search</button>
      </div>

       {/* Users Table */}
       {loading?(
          <p>Loading users...</p>
       ):(
        <table className='table table-bordered table-hover'>
          <thead className='table-light'>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th className='text-center'>Actions</th>
            </tr>
          </thead>
          <tbody>
              {users.length>0?(
              users.map((user)=>(
                  <tr key={user.id}>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.role}</td>
                    <td className='text-center'>
                      <button className='btn btn-sm btn-primary me-2'
                      onClick={()=>navigate(`/admin/edit-user/${user.id}`)}>Edit</button>
                      <button className='btn btn-sm btn-danger' onClick={()=>{openModal();
                        setSelectedUserId(user.id);setModalAction("delete");}}>
                        Delete
                      </button>
                    </td>
                  </tr>
              ))
              ):( <tr>
                <td colSpan="4" className="text-center">
                  No users found
                </td>
              </tr>)}
          </tbody>
        </table>
       )}

       <div className='d-flex flex-column justify-content-center align-items-center'>

        <div style={{ marginTop: "10px" }}>
        <button disabled={page === 0} onClick={()=>dispatch(setPage(page-1))}>
          Prev
        </button>

        <span style={{ margin: "0 10px" }}>
          Page {page + 1} / {totalPage}
        </span>

        <button disabled={page + 1 === totalPage} onClick={()=>dispatch(setPage(page+1))}>
          Next 
        </button>
      </div>

      {/* Page Number Buttons */}
      <div style={{ marginTop: "10px" }}>
        {[...Array(totalPage).keys()].map((p) => (
          <button
            key={p}
            style={{
              margin: "3px",
              padding: "5px 10px",
              backgroundColor: page === p ? "#ddd" : "#fff",
            }}
            onClick={()=>dispatch(setPage(p))}
          >
            {p + 1}
          </button>
        ))}
      </div>
    </div>
    </div>
      

    </>
  )
}

export default AdminDashboard
