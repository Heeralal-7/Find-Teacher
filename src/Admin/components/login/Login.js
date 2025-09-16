import React, { useState, useEffect, useContext } from "react";
import logo from "../../Assets/images/logo-removebg-preview.png";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import { MyContext } from "../../../context/Context"; // Adjust path if needed
import "../../Assets/Css/style.css" 

const Login = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("admintoken");
  const URL = process.env.REACT_APP_API_URL || "http://localhost:5000";

  // --- CONTEXT FOR MODAL ---
  // We alias the context state to avoid naming conflicts with login state
  const { 
    forgotPassword, 
    loading: modalLoading, 
    error: modalError, 
    successMessage: modalSuccessMessage,
    clearMessages 
  } = useContext(MyContext);

  // --- STATE MANAGEMENT ---
  // State for the login form
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // State for controlling the modal's visibility
  const [showModal, setShowModal] = useState(false);
  
  // State for the modal's form inputs
  const [modalFormData, setModalFormData] = useState({
    email: '',
    newPassword: '',
    confirmPassword: '',
  });

  // --- EFFECTS ---
  // Redirect if already logged in
  useEffect(() => {
    if (token) {
      navigate("/desh-overview");
    }
  }, [token, navigate]);

  // --- LOGIN FORM HANDLERS ---
  const handleChange = (e) => {
    const { name, value } = e.target;
    setCredentials((prev) => ({ ...prev, [name]: value }));
  };

  const loginUser = async (loginCredentials) => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.post(`${URL}/admin/login`, loginCredentials);
      if (response.data.success === 1) {
        localStorage.setItem("admintoken", response.data.token);
        return { success: true, message: response.data.message || "Login successful" };
      } else {
        return { success: false, message: response.data.message || "Login failed" };
      }
    } catch (err) {
      const errorMsg = err.response?.data?.message || err.message;
      setError(errorMsg);
      return { success: false, message: errorMsg };
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await loginUser(credentials);
    if (res.success) {
      toast.success(res.message);
      setTimeout(() => navigate("/desh-overview"), 2000);
    } else {
      toast.error(res.message);
    }
  };

  // --- MODAL HANDLERS ---
  const handleModalChange = (e) => {
    const { name, value } = e.target;
    setModalFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleModalSubmit = async (e) => {
    e.preventDefault();
    const success = await forgotPassword(modalFormData);
    if (success) {
      // If successful, close the modal after a delay
      setTimeout(() => handleCloseModal(), 2500);
    }
  };
  
  const handleCloseModal = () => {
    setShowModal(false);
    // Clear any previous success/error messages from the context state
    clearMessages();
    // Reset the form for the next time it opens
    setModalFormData({ email: '', newPassword: '', confirmPassword: '' });
  };

  return (
    <>
      <div className="container-fluid bg-dark min-vh-100 d-flex justify-content-center align-items-center">
        <div className="row w-100">
          {/* Login Card */}
          <div className="col-lg-4 d-flex justify-content-center align-items-center">
            <div className="card login-card bg-black text-white p-4 rounded-3 w-75">
              <div className="text-center mb-3">
                <img src={logo} width="180px" height="120px" alt="Logo" />
              </div>
              <h2 className="text-center">Admin Login</h2>

              {error && <div className="alert alert-danger text-center">{error}</div>}

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label text-warning">Email</label>
                  <input type="email" name="email" className="form-control border-warning bg-dark text-white" value={credentials.email} onChange={handleChange} required />
                </div>
                <div className="mb-3">
                  <label className="form-label text-warning">Password</label>
                  <input type="password" name="password" className="form-control border-warning bg-dark text-white" value={credentials.password} onChange={handleChange} required />
                </div>
                <div className="d-flex justify-content-between">
                  <div>
                    <input type="checkbox" id="remember" className="me-2" />
                    <label htmlFor="remember" className="text-warning">Remember me</label>
                  </div>
                  {/* This span now opens the modal */}
                  <span className="text-warning" role="button" onClick={() => setShowModal(true)}>
                    Forgot password?
                  </span>
                </div>
                <button type="submit" className="btn btn-warning w-100 mt-3" disabled={loading}>
                  {loading ? (
                    <><span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>Logging in...</>
                  ) : "Login"}
                </button>
              </form>
            </div>
          </div>

          {/* Carousel Section */}
         <div className="col-lg-8 p-0">
          <div
            id="retailCarousel"
            className="carousel slide"
            data-bs-ride="carousel"
            data-bs-interval="4000"
          >
            <div className="carousel-inner">
              <div className="carousel-item active">
                <img
                  src="https://images.pexels.com/photos/1438832/pexels-photo-1438832.jpeg"
                  className="d-block w-100"
                  alt="Retail Store 1"
                />
              </div>
              <div className="carousel-item">
                <img
                  src="https://images.pexels.com/photos/27745305/pexels-photo-27745305.jpeg"
                  className="d-block w-100"
                  alt="Retail Store 2"
                />
              </div>
              <div className="carousel-item">
                <img
                  src="https://images.pexels.com/photos/1396132/pexels-photo-1396132.jpeg"
                  className="d-block w-100"
                  alt="Retail Store 3"
                />
              </div>
            </div>
            <button
              className="carousel-control-prev"
              type="button"
              data-bs-target="#retailCarousel"
              data-bs-slide="prev"
            >
              <span
                className="carousel-control-prev-icon"
                aria-hidden="true"
              ></span>
              <span className="visually-hidden">Previous</span>
            </button>
            <button
              className="carousel-control-next"
              type="button"
              data-bs-target="#retailCarousel"
              data-bs-slide="next"
            >
              <span
                className="carousel-control-next-icon"
                aria-hidden="true"
              ></span>
              <span className="visually-hidden">Next</span>
            </button>
          </div>
        </div>
        </div>
      </div>

      {/* --- FORGOT PASSWORD MODAL JSX (INTEGRATED) --- */}
      {showModal && (
        <div className="modal-backdrop" onClick={handleCloseModal}>
          <div className="modal-content-container" onClick={(e) => e.stopPropagation()}> {/* Prevents closing when clicking inside the modal */}
            <div className="card bg-black text-white p-4 rounded-3">
              <div className="modal-header mb-3">
                <h4 className="modal-title">Reset Password</h4>
                <button type="button" className="btn-close btn-close-white" onClick={handleCloseModal}></button>
              </div>
              <div className="modal-body">
                {modalError && <div className="alert alert-danger">{modalError}</div>}
                {modalSuccessMessage && <div className="alert alert-success">{modalSuccessMessage}</div>}

                <form onSubmit={handleModalSubmit}>
                  <div className="mb-3">
                    <label className="form-label text-warning">Email</label>
                    <input type="email" name="email" className="form-control border-warning bg-dark text-white" value={modalFormData.email} onChange={handleModalChange} required />
                  </div>
                  <div className="mb-3">
                    <label className="form-label text-warning">New Password</label>
                    <input type="password" name="newPassword" className="form-control border-warning bg-dark text-white" value={modalFormData.newPassword} onChange={handleModalChange} required />
                  </div>
                  <div className="mb-3">
                    <label className="form-label text-warning">Confirm Password</label>
                    <input type="password" name="confirmPassword" className="form-control border-warning bg-dark text-white" value={modalFormData.confirmPassword} onChange={handleModalChange} required />
                  </div>
                  <button type="submit" className="btn btn-warning w-100 mt-3" disabled={modalLoading}>
                    {modalLoading ? 'Updating...' : 'Update Password'}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Login;