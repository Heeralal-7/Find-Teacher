import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

// Default avatar image
import UserAvatar from "../Assets/images/avatar.jpeg";
import '../Assets/Css/headerCss.css';

const DashboardHeader = () => {
  const navigate = useNavigate();

  // Dummy user data (replace with real later if needed)
  const [userData, setUserData] = useState({
    name: "John Doe",
    email: "johndoe@example.com",
    profileImage: null,
  });

  const [showProfileModal, setShowProfileModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editedData, setEditedData] = useState({});
  const [profileImageFile, setProfileImageFile] = useState(null);

  // Open profile modal
  const handleProfileClick = (e) => {
    e.preventDefault();
    setShowProfileModal(true);
  };

  // Close modal
  const closeModal = () => {
    setShowProfileModal(false);
    setIsEditing(false);
    setEditedData({});
    setProfileImageFile(null);
  };

  // Edit profile
  const handleEdit = () => {
    setIsEditing(true);
    setEditedData({ ...userData });
  };

  // Cancel editing
  const handleCancel = () => {
    setIsEditing(false);
    setEditedData({});
    setProfileImageFile(null);
  };

  // Input change
  const handleInputChange = (field, value) => {
    setEditedData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  // Image change
  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setProfileImageFile(file);

      const reader = new FileReader();
      reader.onload = (event) => {
        setEditedData(prev => ({
          ...prev,
          profileImagePreview: event.target.result
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  // Save changes (dummy local update)
  const handleSave = () => {
    const updatedData = {
      ...userData,
      ...editedData,
      profileImage: editedData.profileImagePreview || userData.profileImage,
    };

    setUserData(updatedData);
    setIsEditing(false);
    setEditedData({});
    setProfileImageFile(null);
    setShowProfileModal(false);
    alert("Profile updated successfully (local only)");
  };

  // Logout (dummy)
  const handleLogout = () => {
    alert("Logged out (dummy)");
    navigate('/login');
  };

  return (
    <>
      <div className="header px-0 mx-0">
        <div className="navbar-custom navbar navbar-expand-lg bg-color  shadow-sm px-0 mx-0 pe-5 me-5"
          style={{ position: "fixed", top: "0px", width: "100%", zIndex: "99",backgroundColor:"#5D0193" }}>
          <div className="container-fluid px-0">
            <div>
              <h5 className="text-white mt-3 ps-3" style={{ fontWeight: '600' }}>Admin Dashboard</h5>
            </div>
            <ul className="navbar-nav navbar-right-wrap ms-lg-auto d-flex nav-top-wrap align-items-center ms-4 ms-lg-0">
              <li className="dropdown ms-2">
                <Link to="#" className="rounded-circle" role="button"
                  id="dropdownUser" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                  <div className="avatar avatar-md avatar-indicators avatar-online">
                    <img
                      alt="avatar"
                      src={userData.profileImage || UserAvatar}
                      className="rounded-circle"
                      style={{ width: '40px', height: '40px', objectFit: 'cover' }}
                    />
                  </div>
                </Link>
                <div style={{ minWidth: "200px" }} className="dropdown-menu dropdown-menu-end"
                  aria-labelledby="dropdownUser">
                  <div className="px-4 pb-0 pt-2">
                    <div className="lh-1">
                      <h5 className="mb-1">{userData.name}</h5>
                      <Link to="#" className="text-inherit fs-6" onClick={handleProfileClick}>
                        View my profile
                      </Link>
                    </div>
                    <div className="dropdown-divider mt-3 mb-2" />
                  </div>
                  <ul className="list-unstyled">
                    <li>
                      <Link to="#" className="dropdown-item d-flex align-items-center" onClick={handleProfileClick}>
                        Edit Profile
                      </Link>
                    </li>
                    <li style={{ cursor: "pointer" }} onClick={handleLogout}>
                      <Link to="#" className="dropdown-item">Sign Out</Link>
                    </li>
                  </ul>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Profile Modal */}
      {showProfileModal && (
        <>
          <div className="modal-backdrop fade show" onClick={closeModal}></div>
          <div className="modal fade show d-block" tabIndex="-1" role="dialog">
            <div className="modal-dialog modal-md" role="document">
              <div className="modal-content">
                <div className="modal-body p-4">
                  <div className="text-center position-relative">
                    {!isEditing && (
                      <button className="btn btn-outline-primary btn-sm position-absolute"
                        style={{ top: '0px', right: '0px' }} onClick={handleEdit}>
                        Edit
                      </button>
                    )}

                    <div className="mb-4">
                      <img
                        src={
                          isEditing && editedData.profileImagePreview
                            ? editedData.profileImagePreview
                            : (userData.profileImage || UserAvatar)
                        }
                        alt="User Avatar"
                        className="rounded-circle border border-3 border-light shadow"
                        style={{ width: '100px', height: '100px', objectFit: 'cover' }}
                      />
                      {isEditing && (
                        <div className="mt-2">
                          <label htmlFor="profileImageInput" className="btn btn-sm btn-light border">Change</label>
                          <input type="file" id="profileImageInput" accept="image/*"
                            style={{ display: 'none' }} onChange={handleImageChange} />
                        </div>
                      )}
                    </div>

                    <div className="mb-4">
                      {isEditing ? (
                        <input type="text" className="form-control text-center fs-4 fw-bold"
                          value={editedData.name || ''} onChange={(e) => handleInputChange('name', e.target.value)} />
                      ) : (
                        <h3 className="text-primary mb-2" style={{ fontWeight: '600' }}>
                          {userData.name}
                        </h3>
                      )}
                    </div>

                    <div className="text-start">
                      <div className="row mb-3">
                        <div className="col-4"><strong className="text-muted">Name</strong></div>
                        <div className="col-8">
                          {isEditing ? (
                            <input type="text" className="form-control form-control-sm"
                              value={editedData.name || ''} onChange={(e) => handleInputChange('name', e.target.value)} />
                          ) : (
                            <span>{userData.name}</span>
                          )}
                        </div>
                      </div>
                      <div className="row mb-3">
                        <div className="col-4"><strong className="text-muted">Email</strong></div>
                        <div className="col-8">
                          {isEditing ? (
                            <input type="email" className="form-control form-control-sm"
                              value={editedData.email || ''} onChange={(e) => handleInputChange('email', e.target.value)} />
                          ) : (
                            <span>{userData.email}</span>
                          )}
                        </div>
                      </div>
                    </div>

                    {isEditing && (
                      <div className="d-flex justify-content-center gap-2 mt-4">
                        <button className="btn btn-success btn-sm px-4" onClick={handleSave}>
                          Save
                        </button>
                        <button className="btn btn-secondary btn-sm px-4" onClick={handleCancel}>
                          Cancel
                        </button>
                      </div>
                    )}

                    {!isEditing && (
                      <button type="button" className="btn btn-outline-secondary btn-sm mt-3" onClick={closeModal}>
                        Close
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default DashboardHeader;
