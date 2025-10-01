import React from "react";
import { Navigate, Routes, Route, useLocation, Outlet } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
// import HomeServices from "./Admin/components/homeServices/HomeServices";
import AdminDashboard from "./Admin/AdminDashboard";
import DeshbordOverview from "./Admin/components/deshboardOverview/DeshbordOverview";
import Login from "./Admin/components/login/Login";
import { DashboardSidebar } from "./Admin/Includes/DashboardSidebar";
import DashboardHeader from "./Admin/Includes/DashboardHeader";
// import ContactUs from "./Admin/components/contactUs/ContactUs";
// import AboutUs from "./Admin/components/about-us/AboutUs";



// Protected Route Component
const ProtectedRoute = () => {
  const location = useLocation();
  const token = localStorage.getItem('admintoken');
  
  if (!token) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  return (
    <main className="mainWrapper main-wrapper position-relative">
      <div className="container-fluid p-0">
        <div className="row g-0">
          {/* Main Content Column - Full width since sidebar is fixed */}
          <div className="col-12">
            {/* Header Row */}
            <div className="row g-0">
              <div className="col-12">
                <DashboardHeader />
              </div>
            </div>
            
            {/* Content Area */}
            <div className="content-wrapper  ">
              <Outlet />
            </div>
          </div>
        </div>
      </div>
      
      {/* Fixed Sidebar - Always present */}
      <DashboardSidebar />

      {/* Toast Container for notifications */}
      <ToastContainer 
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
      />
    </main>
  );
};

function App() {
  return (
    <>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        
        {/* Protected Dashboard Routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/admin" element={<AdminDashboard />} />
          {/* <Route path="/deshbord/home-services" element={<HomeServices />} /> */}
          <Route path="/desh-overview" element={<DeshbordOverview />} />
          {/* <Route path="/deshbord/contact" element={<ContactUs />} />
          <Route path="/deshbord/about-us" element={<AboutUs />} />
   */}

        </Route>
      </Routes>
    </>
  );
}

export default App;