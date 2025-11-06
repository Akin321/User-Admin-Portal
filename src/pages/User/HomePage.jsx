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
  const [todos, setTodos] = useState([]);
  const [task, setTask] = useState("");

  // ✅ Add Task
  const handleAddTask = () => {
    if (!task.trim()) return;
    setTodos([...todos, { id: Date.now(), text: task, completed: false }]);
    setTask("");
  };

  // ✅ Delete Task
  const handleDelete = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  // ✅ Mark Completed
  const toggleComplete = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };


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

    <div className="container py-5">

      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2>Todo App </h2>
        <div className="d-flex align-items-center gap-3">
        <button className="btn btn-danger" onClick={() => openLogoutModal}>
          Logout
        </button>
        <button className="btn btn-primary " onClick={() => navigate("/profile")} > Go to Profile </button>
        </div>
      </div>

      <div className="card shadow-sm p-4">
        <h4>Create a Task</h4>

        <div className="input-group mb-3">
          <input
            type="text"
            className="form-control"
            placeholder="Enter task..."
            value={task}
            onChange={(e) => setTask(e.target.value)}
          />
          <button className="btn btn-primary" onClick={handleAddTask}>
            Add
          </button>
        </div>

        <h5 className="mt-3">Your Tasks</h5>
        <ul className="list-group">
          {todos.length === 0 && (
            <li className="list-group-item text-muted text-center">
              No tasks added yet!
            </li>
          )}

          {todos.map((todo) => (
            <li
              key={todo.id}
              className="list-group-item d-flex justify-content-between align-items-center"
            >
              <span
                onClick={() => toggleComplete(todo.id)}
                style={{
                  cursor: "pointer",
                  textDecoration: todo.completed ? "line-through" : "none",
                  color: todo.completed ? "green" : "black",
                  fontWeight: todo.completed ? "bold" : "normal",
                }}
              >
                {todo.text}
              </span>
              <div>
              <button
                className="btn btn-sm btn-danger me-2"
                onClick={() => handleDelete(todo.id)}
              >
                Delete
              </button>
              <button className="btn btn-success">Mark Completed</button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
    </>
  );
};

export default HomePage;
