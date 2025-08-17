import { useEffect, useState } from 'react'
import { Routes,Route } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import HomePage from './pages/Homepage'
import { ToastContainer, toast } from 'react-toastify';
import ProtectedRoute from './components/Routes/ProtectedRoute'
import PublicRoute from './components/Routes/PublicRoute'
import "tailwindcss";
import { useDispatch } from 'react-redux'
import { getCurrentUser } from './redux/features/authAction'
import Donar from './pages/Dashboard/Donar'
import Hospital from './pages/Dashboard/Hospital'
import Analytics from './pages/Dashboard/Analytics'
import AdminDonar from './components/shared/Admin/AdminDonar'
import AdminHospital from './components/shared/Admin/AdminHospital'
import AdminInventory from './components/shared/Admin/AdminInventory'
import About from './pages/About'
function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    if (localStorage.getItem("token")) {
      dispatch(getCurrentUser());
    }
  }, [dispatch]);
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-gray-800 to-black p-4">
      <div className="w-full max-w-lg bg-gray-900/80 backdrop-blur-md rounded-2xl shadow-xl border border-gray-700 p-6">
        <Routes>
          <Route path="/" element={<ProtectedRoute><HomePage /></ProtectedRoute>} />
          <Route path="/login" element={<PublicRoute><Login /></PublicRoute>} />
          <Route path="/register" element={<PublicRoute><Register /></PublicRoute>} />
          <Route path="/donar" element={<ProtectedRoute><Donar /></ProtectedRoute>} />
          <Route path='/hospital' element={<ProtectedRoute><Hospital/></ProtectedRoute>}/>
          <Route path='/analytics' element={<ProtectedRoute><Analytics/></ProtectedRoute>}/>
          <Route path='/org-det' element={<ProtectedRoute><AdminInventory/></ProtectedRoute>}/>
          <Route path='/donar-list' element={<ProtectedRoute><AdminDonar/></ProtectedRoute>}/>
          <Route path='/hospital-list' element={<ProtectedRoute><AdminHospital/></ProtectedRoute>}/>
          <Route path='/about' element={<ProtectedRoute><About/></ProtectedRoute>}/>
        </Routes>
        <ToastContainer position="top-right" autoClose={3000} />
      </div>
    </div>
  )
}


export default App
