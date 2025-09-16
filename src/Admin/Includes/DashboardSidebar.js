import React, { useState, useEffect } from "react";
import logo from "../Assets/images/logo-removebg-preview.png"
import { NavLink, Link } from "react-router-dom";
import "../Assets/Css/style.css"

const DashboardSidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Check if screen is mobile size
  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 992);
    };
    
    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
  };

  const closeSidebar = () => {
    setIsCollapsed(false);
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isMobile && (
        <div 
          className={`offcanvas-backdrop fade ${isCollapsed ? 'show' : ''}`}
          onClick={closeSidebar}
          style={{ 
            zIndex: 1040,
            display: isCollapsed ? 'block' : 'none'
          }}
        ></div>
      )}

      {/* Toggle Button for Mobile */}
      {isMobile && (
        <button
          className="btn btn-primary position-fixed top-0 start-0 m-3"
          style={{ zIndex: 1050 }}
          onClick={toggleSidebar}
          aria-label="Toggle sidebar"
        >
          <i className={`bi ${isCollapsed ? 'bi-x-lg' : 'bi-list'}`}></i>
        </button>
      )}

      {/* Sidebar */}
      <div 
        className={`navbar-vertical navbar nav-dashboard border-end bg-white  ${
          isMobile && isCollapsed ? 'show' : ''
        }`}
        style={{
          height: "100vh",
          width: "280px",
          position: "fixed",
          top: 0,
          left: isMobile ? (isCollapsed ? 0 : "-280px") : 0,
          transition: "left 0.3s ease-in-out",
          zIndex: 1045,
          overflowY: "auto"
        }}
      >
        <div className="h-100 w-100">
          {/* Brand logo */}
          <div className="border-bottom p-3 d-flex justify-content-between align-items-center">
            <Link className="navbar-brand">
              <img
                src={logo}
                width="100px"
                className="object-fit-contain"
                alt="Logo"
              />
            </Link>
            {/* Close button for mobile */}
            {isMobile && (
              <button
                className="btn btn-sm btn-outline-secondary"
                onClick={closeSidebar}
                aria-label="Close sidebar"
              >
                <i className="bi bi-x-lg"></i>
              </button>
            )}
          </div>

          {/* Navigation Items */}
          <ul className="navbar-nav flex-column gap-1 ps-0 p-3" id="sideNavbar">
            <li className="nav-item button-hover rounded-start rounded-pill">
              <NavLink
                to="/desh-overview"
                end
                className={({ isActive }) =>
                  isActive ? "nav-link active d-flex align-items-center" : "nav-link d-flex align-items-center"
                }
                onClick={() => isMobile && closeSidebar()}
              >
                <i className="bi bi-house-door me-3 icon-xxs fs-5 nav-icon icon-color" />
                <span className="nav-text" style={{ fontSize: "14px", color: "#1D7BA9" }}>
                  Dashboard
                </span>
              </NavLink>
            </li>
            <li className="nav-item button-hover rounded-start rounded-pill">
              <NavLink
                to="/deshbord/home-services"
                end
                className={({ isActive }) =>
                  isActive ? "nav-link active d-flex align-items-center" : "nav-link d-flex align-items-center"
                }
                onClick={() => isMobile && closeSidebar()}
              >
                <i className="fa-regular fa-user icon-color me-3"></i>
                <span className="nav-text" style={{ color: "#1D7BA9", fontSize: "14px" }}>
                  Home Services
                </span>
              </NavLink>
            </li>

            <li className="nav-item button-hover rounded-start rounded-pill">
              <NavLink
                to="/deshbord/contact"
                end
                className={({ isActive }) =>
                  isActive ? "nav-link active d-flex align-items-center" : "nav-link d-flex align-items-center"
                }
                onClick={() => isMobile && closeSidebar()}
              >
                <i className="fa-regular fa-user icon-color me-3"></i>
                <span className="nav-text" style={{ color: "#1D7BA9", fontSize: "14px" }}>
                  Contact Us
                </span>
              </NavLink>
            </li>

            <li className="nav-item button-hover rounded-start rounded-pill">
              <NavLink
                to="/deshbord/about-us"
                end
                className={({ isActive }) =>
                  isActive ? "nav-link active d-flex align-items-center" : "nav-link d-flex align-items-center"
                }
                onClick={() => isMobile && closeSidebar()}
              >
                <i className="fa-regular fa-user icon-color me-3"></i>
                <span className="nav-text" style={{ color: "#1D7BA9", fontSize: "14px" }}>
                  About Us
                </span>
              </NavLink>
            </li>

            <li className="nav-item button-hover rounded-start rounded-pill">
              <NavLink
                to="/deshbord/posted-property"
                end
                className={({ isActive }) =>
                  isActive ? "nav-link active d-flex align-items-center" : "nav-link d-flex align-items-center"
                }
                onClick={() => isMobile && closeSidebar()}
              >
                <i className="fa-regular fa-user icon-color me-3"></i>
                <span className="nav-text" style={{ color: "#1D7BA9", fontSize: "14px" }}>
                  Posted Property
                </span>
              </NavLink>
            </li>
            <li className="nav-item button-hover rounded-start rounded-pill">
              <NavLink
                to="/deshbord/create-propertyType"
                end
                className={({ isActive }) =>
                  isActive ? "nav-link active d-flex align-items-center" : "nav-link d-flex align-items-center"
                }
                onClick={() => isMobile && closeSidebar()}
              >
                <i className="fa-regular fa-user icon-color me-3"></i>
                <span className="nav-text" style={{ color: "#1D7BA9", fontSize: "14px" }}>
                  Create Property
                </span>
              </NavLink>
            </li>
          
            <li className="nav-item button-hover rounded-start rounded-pill">
              <NavLink
                to="/deshbord/create-list-packages"
                end
                className={({ isActive }) =>
                  isActive ? "nav-link active d-flex align-items-center" : "nav-link d-flex align-items-center"
                }
                onClick={() => isMobile && closeSidebar()}
              >
                <i className="fa-regular fa-user icon-color me-3"></i>
                <span className="nav-text" style={{ color: "#1D7BA9", fontSize: "14px" }}>
                  Create Packages
                </span>
              </NavLink>
            </li>

              <li className="nav-item button-hover rounded-start rounded-pill">
              <NavLink
                to="/deshbord/create-cities"
                end
                className={({ isActive }) =>
                  isActive ? "nav-link active d-flex align-items-center" : "nav-link d-flex align-items-center"
                }
                onClick={() => isMobile && closeSidebar()}
              >
                <i className="fa-regular fa-user icon-color me-3"></i>
                <span className="nav-text" style={{ color: "#1D7BA9", fontSize: "14px" }}>
                 Create City
                </span>
              </NavLink>
            </li>

            <li className="nav-item button-hover rounded-start rounded-pill">
              <NavLink
                to="/deshbord/upload-service"
                end
                className={({ isActive }) =>
                  isActive ? "nav-link active d-flex align-items-center" : "nav-link d-flex align-items-center"
                }
                onClick={() => isMobile && closeSidebar()}
              >
                <i className="fa-regular fa-user icon-color me-3"></i>
                <span className="nav-text" style={{ color: "#1D7BA9", fontSize: "14px" }}>
                  Upload Services
                </span>
              </NavLink>
            </li>

            <li className="nav-item button-hover rounded-start rounded-pill">
              <NavLink
                to="/deshbord/mover-service"
                end
                className={({ isActive }) =>
                  isActive ? "nav-link active d-flex align-items-center" : "nav-link d-flex align-items-center"
                }
                onClick={() => isMobile && closeSidebar()}
              >
                <i className="fa-regular fa-user icon-color me-3"></i>
                <span className="nav-text" style={{ color: "#1D7BA9", fontSize: "14px" }}>
                  Mover Services
                </span>
              </NavLink>
            </li>
            <li className="nav-item button-hover rounded-start rounded-pill">
              <NavLink
                to="/deshbord/create-mover-service"
                end
                className={({ isActive }) =>
                  isActive ? "nav-link active d-flex align-items-center" : "nav-link d-flex align-items-center"
                }
                onClick={() => isMobile && closeSidebar()}
              >
                <i className="fa-regular fa-user icon-color me-3"></i>
                <span className="nav-text" style={{ color: "#1D7BA9", fontSize: "14px" }}>
                 Create Mover Services
                </span>
              </NavLink>
            </li>
          

            <li className="nav-item button-hover rounded-start rounded-pill">
              <NavLink
                to="/deshbord/legal-services"
                end
                className={({ isActive }) =>
                  isActive ? "nav-link active d-flex align-items-center" : "nav-link d-flex align-items-center"
                }
                onClick={() => isMobile && closeSidebar()}
              >
                <i className="fa-regular fa-user icon-color me-3"></i>
                <span className="nav-text" style={{ color: "#1D7BA9", fontSize: "14px" }}>
                  Legal Services
                </span>
              </NavLink>
            </li>

            <li className="nav-item button-hover rounded-start rounded-pill">
              <NavLink
                to="/deshbord/create-legal-services"
                end
                className={({ isActive }) =>
                  isActive ? "nav-link active d-flex align-items-center" : "nav-link d-flex align-items-center"
                }
                onClick={() => isMobile && closeSidebar()}
              >
                <i className="fa-regular fa-user icon-color me-3"></i>
                <span className="nav-text" style={{ color: "#1D7BA9", fontSize: "14px" }}>
                  Create Legal Services
                </span>
              </NavLink>
            </li>

            <li className="nav-item button-hover rounded-start rounded-pill">
              <NavLink
                to="/deshbord/create-guidelines"
                end
                className={({ isActive }) =>
                  isActive ? "nav-link active d-flex align-items-center" : "nav-link d-flex align-items-center"
                }
                onClick={() => isMobile && closeSidebar()}
              >
                <i className="fa-regular fa-user icon-color me-3"></i>
                <span className="nav-text" style={{ color: "#1D7BA9", fontSize: "14px" }}>
                  Guideline Seller
                </span>
              </NavLink>
            </li>
            <li className="nav-item button-hover rounded-start rounded-pill">
              <NavLink
                to="/deshbord/create-testimonial"
                end
                className={({ isActive }) =>
                  isActive ? "nav-link active d-flex align-items-center" : "nav-link d-flex align-items-center"
                }
                onClick={() => isMobile && closeSidebar()}
              >
                <i className="fa-regular fa-user icon-color me-3"></i>
                <span className="nav-text" style={{ color: "#1D7BA9", fontSize: "14px" }}>
                  Create Testimonial
                </span>
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
};

export { DashboardSidebar };