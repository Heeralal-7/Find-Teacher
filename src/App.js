import React from "react";
import { Navigate, Routes, Route, useLocation, Outlet } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import HomeServices from "./Admin/components/homeServices/HomeServices";
import AdminDashboard from "./Admin/AdminDashboard";
import DeshbordOverview from "./Admin/components/deshboardOverview/DeshbordOverview";
import Login from "./Admin/components/login/Login";
import { DashboardSidebar } from "./Admin/Includes/DashboardSidebar";
import DashboardHeader from "./Admin/Includes/DashboardHeader";
import ContactUs from "./Admin/components/contactUs/ContactUs";
import PostedProperty from "./Admin/components/posted-property/PostedProperty";
import UploadServices from "./Admin/components/uploadService/UploadServices";
import MoverServices from "./Admin/components/mover-service/MoverServices";
import LegalServices from "./Admin/components/legel-services/LegelServices";
import AddServiceType from "./Admin/components/create-legal-services/CreateLegal";
import AboutUs from "./Admin/components/about-us/AboutUs";
import GuidelineSeller from "./Admin/components/guideline-seller/GuidelineSeller";
import CreateMoverService from "./Admin/components/create-mover-services/createMoverServices";
import CreateUserPropertyType from "./Admin/components/create-propertyType/CreateUserPropertyType";
import City from "./Admin/components/create-city/City";
import AdminPackageManager from "./Admin/components/list-packages/List-Packages";
import TestimonialForm from "./Admin/components/create-Testimonial/CreateTestimonial";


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
          <Route path="/deshbord/home-services" element={<HomeServices />} />
          <Route path="/desh-overview" element={<DeshbordOverview />} />
          <Route path="/deshbord/contact" element={<ContactUs />} />
          <Route path="/deshbord/about-us" element={<AboutUs />} />
          <Route path="/deshbord/posted-property" element={<PostedProperty />} />
          <Route path="/deshbord/upload-service" element={<UploadServices />} />
          <Route path="/deshbord/mover-service" element={<MoverServices />} />
          <Route path="/deshbord/create-mover-service" element={<CreateMoverService/>} />
          <Route path="/deshbord/create-cities" element={<City/>} />
          <Route path="/deshbord/legal-services" element={<LegalServices/>} />
          <Route path="/deshbord/create-legal-services" element={<AddServiceType/>} />
          <Route path="/deshbord/create-guidelines" element={<GuidelineSeller/>} />
          <Route path="/deshbord/create-propertyType" element={<CreateUserPropertyType/>} />
          <Route path="/deshbord/create-list-packages" element={<AdminPackageManager/>} />
          <Route path="/deshbord/create-testimonial" element={<TestimonialForm/>} />
        </Route>
      </Routes>
    </>
  );
}

export default App;