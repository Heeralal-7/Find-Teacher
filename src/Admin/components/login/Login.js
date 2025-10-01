import React, { useState, useEffect } from "react";
import logo from "../../Assets/images/frp_logo.png";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import "../../Assets/Css/style.css";

const Login = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("admintoken");
  const URL = process.env.REACT_APP_API_URL || "http://localhost:3000";

  // --- STATE MANAGEMENT ---
  const [credentials, setCredentials] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Forgot Password Modal
  const [showModal, setShowModal] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [modalFormData, setModalFormData] = useState({
    email: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [modalLoading, setModalLoading] = useState(false);
  const [modalError, setModalError] = useState(null);
  const [modalSuccessMessage, setModalSuccessMessage] = useState(null);

  // --- EFFECTS ---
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

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const loginUser = async (loginCredentials) => {
    setLoading(true);
    setError(null);

    try {
      console.log("Attempting login:", loginCredentials);

      const config = {
        headers: {
          "Content-Type": "application/json",
          "ngrok-skip-browser-warning": "true",
        },
        timeout: 10000,
      };

      const response = await axios.post(
        `${URL}/api/v1/auth/login`,
        loginCredentials,
        config
      );

      if (response.data.success === 1 || response.data.success === true) {
        localStorage.setItem("admintoken", response.data.token);
        return {
          success: true,
          message: response.data.message || "Login successful",
        };
      } else {
        return { success: false, message: response.data.message || "Login failed" };
      }
    } catch (err) {
      let errorMsg = "Login failed";

      if (err.code === "ECONNABORTED") {
        errorMsg = "Request timeout - please check your connection";
      } else if (err.response) {
        errorMsg = err.response.data?.message || `Server error: ${err.response.status}`;
      } else if (err.request) {
        errorMsg = "No response from server - check if API is running";
      } else {
        errorMsg = err.message;
      }

      setError(errorMsg);
      return { success: false, message: errorMsg };
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!credentials.email || !credentials.password) {
      toast.error("Please fill in all fields");
      return;
    }

    const res = await loginUser(credentials);
    if (res.success) {
      toast.success(res.message);
      setTimeout(() => navigate("/desh-overview"), 2000);
    } else {
      toast.error(res.message);
    }
  };

  // --- MODAL HANDLERS (local, no context) ---
  const handleModalChange = (e) => {
    const { name, value } = e.target;
    setModalFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleModalSubmit = async (e) => {
    e.preventDefault();
    setModalLoading(true);
    setModalError(null);
    setModalSuccessMessage(null);

    // Dummy validation
    if (modalFormData.newPassword !== modalFormData.confirmPassword) {
      setModalError("Passwords do not match");
      setModalLoading(false);
      return;
    }

    // Simulate API call
    setTimeout(() => {
      setModalLoading(false);
      setModalSuccessMessage("Password reset successful!");
      setTimeout(() => handleCloseModal(), 2000);
    }, 1500);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setModalError(null);
    setModalSuccessMessage(null);
    setModalFormData({ email: "", newPassword: "", confirmPassword: "" });
  };

  return (
    <>
      <div className="container-fluid login-fullpage min-vh-100 d-flex justify-content-center align-items-center">
        <div className="row w-100">
          {/* Login Card */}
          <div className="col-lg-4 d-flex justify-content-center align-items-center">
            <div className="card login-card text-dark p-4 rounded-3 w-75">
              <div className="text-center mb-3">
                <img src={logo} width="180px" height="120px" alt="Logo" />
              </div>
              <h2 className="text-center">Admin Login</h2>

              {error && <div className="alert alert-danger text-center">{error}</div>}

              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label text-black">Email</label>
                  <input
                    type="email"
                    name="email"
                    className="form-control border-black text-black"
                    value={credentials.email}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="mb-3">
                  <label className="form-label text-black">Password</label>
                  <div className="position-relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      className="form-control border-black text-black pe-5"
                      value={credentials.password}
                      onChange={handleChange}
                      required
                    />
                    <button
                      type="button"
                      className="btn position-absolute end-0 top-50 translate-middle-y me-2 text-black"
                      onClick={togglePasswordVisibility}
                      style={{ background: "none", border: "none", padding: "0.25rem" }}
                    >
                      {showPassword ? "🙈" : "👁️"}
                    </button>
                  </div>
                </div>
                <div className="d-flex justify-content-between">
                  <div>
                    <input type="checkbox" id="remember" className="me-2" />
                    <label htmlFor="remember" className="text-black">Remember me</label>
                  </div>
                  <span className="text-black" role="button" onClick={() => setShowModal(true)}>
                    Forgot password?
                  </span>
                </div>
                <button type="submit" className="btn btn-login w-100 mt-3 text-white" disabled={loading}>
                  {loading ? "Logging in..." : "Login"}
                </button>
              </form>
            </div>
          </div>

          {/* Carousel Section */}
          <div className="col-lg-8 p-0">
            <div id="retailCarousel" className="carousel slide" data-bs-ride="carousel" data-bs-interval="4000">
              <div className="carousel-inner">
                <div className="carousel-item active">
                  <img src="https://images.pexels.com/photos/5212649/pexels-photo-5212649.jpeg" className="d-block w-100" alt="Retail Store 1" />
                </div>
                <div className="carousel-item">
                  <img src="https://images.pexels.com/photos/5211428/pexels-photo-5211428.jpeg" className="d-block w-100" alt="Retail Store 2" />
                </div>
                <div className="carousel-item">
                  <img src="https://images.pexels.com/photos/716276/pexels-photo-716276.jpeg" className="d-block w-100" alt="Retail Store 3" />
                </div>
              </div>
              <button className="carousel-control-prev" type="button" data-bs-target="#retailCarousel" data-bs-slide="prev">
                <span className="carousel-control-prev-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Previous</span>
              </button>
              <button className="carousel-control-next" type="button" data-bs-target="#retailCarousel" data-bs-slide="next">
                <span className="carousel-control-next-icon" aria-hidden="true"></span>
                <span className="visually-hidden">Next</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* --- FORGOT PASSWORD MODAL --- */}
      {showModal && (
        <div className="modal-backdrop" onClick={handleCloseModal}>
          <div className="modal-content-container" onClick={(e) => e.stopPropagation()}>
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
                    <input
                      type="email"
                      name="email"
                      className="form-control border-warning bg-dark text-white"
                      value={modalFormData.email}
                      onChange={handleModalChange}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label text-warning">New Password</label>
                    <input
                      type="password"
                      name="newPassword"
                      className="form-control border-warning bg-dark text-white"
                      value={modalFormData.newPassword}
                      onChange={handleModalChange}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label className="form-label text-warning">Confirm Password</label>
                    <input
                      type="password"
                      name="confirmPassword"
                      className="form-control border-warning bg-dark text-white"
                      value={modalFormData.confirmPassword}
                      onChange={handleModalChange}
                      required
                    />
                  </div>
                  <button type="submit" className="btn btn-warning w-100 mt-3" disabled={modalLoading}>
                    {modalLoading ? "Updating..." : "Update Password"}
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
