import React from 'react'
import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import AdminLoginPage from './pages/Admin/AdminLoginPage';
import AdminDashboard from './pages/Admin/AdminDashboard';
import UserForm from './pages/Admin/userForm';
import LoginPage from './pages/User/LoginPage';
import HomePage from './pages/User/HomePage';
import RegisterPage from './pages/User/RegisterPage';
import ProfilePage from './pages/User/ProfilePage';
import DemoPage from './pages/User/DemoPage';


const ProtectedRoute=({children,roleRequired})=>{
  const {token,role}=useSelector((state)=>state.auth);
  if(!token&&!roleRequired) return <Navigate to="/login"></Navigate>
  if(roleRequired && role!=roleRequired) return <Navigate to="/admin/login"></Navigate>
  return children;
};

const LoginProtect=({children,Role})=>{
  const token=localStorage.getItem("token");
  if(token&&Role=="Admin"){
    return <Navigate to="/admin/dashboard" replace />;;
  }
  else if(token&&Role=="User"){
    return <Navigate to="/" replace />;
    
  }
  return children;
}

const App = () => {
  return (
    <BrowserRouter>

    <Routes>
      <Route path="/login" element={<LoginProtect Role="User"><LoginPage/></LoginProtect>}/>
      <Route path="/admin/login" element={<LoginProtect Role="Admin"><AdminLoginPage/></LoginProtect>}/>
      <Route path="/admin/create-user" element={<ProtectedRoute><UserForm/></ProtectedRoute>}/>
      <Route path="/admin/edit-user/:id" element={<ProtectedRoute><UserForm/></ProtectedRoute>}/>
      <Route path='/' element={<ProtectedRoute><HomePage/></ProtectedRoute>}></Route>
      <Route path="/demo" element={<DemoPage/>}></Route>
      <Route path="/register" element={<RegisterPage/>}/>
      <Route path="/profile" element={<ProtectedRoute><ProfilePage/></ProtectedRoute>}/>
      <Route path="/admin/dashboard" element={<ProtectedRoute roleRequired="ADMIN"><AdminDashboard/></ProtectedRoute>}/>

    </Routes>
    </BrowserRouter>
  )
}

export default App
