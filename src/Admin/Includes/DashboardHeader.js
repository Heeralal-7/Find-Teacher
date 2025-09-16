import React, { useState, useEffect, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { MyContext } from '../../context/Context'; // 1. AuthContext को इम्पोर्ट करें

// डिफ़ॉल्ट अवतार इमेज
import UserAvatar from "../Assets/images/avatar.jpeg";
import '../Assets/Css/headerCss.css';

const DashboardHeader = () => {
  // 2. सन्दर्भ (Context) से आवश्यक चीज़ें प्राप्त करें, जिसमें fetchUserProfile भी शामिल है
  const { currentUser, editProfile, loading, logout, fetchUserProfile } = useContext(MyContext);
  const navigate = useNavigate();

  // मोडल और एडिटिंग स्थिति के लिए स्टेट्स
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  // उपयोगकर्ता डेटा और एडिट किए जा रहे डेटा के लिए स्टेट्स
  const [userData, setUserData] = useState(currentUser || {});
  const [editedData, setEditedData] = useState({});
  const [profileImageFile, setProfileImageFile] = useState(null);

  const URL = process.env.REACT_APP_API_URL; // सर्वर URL

  // 3. Component माउंट होने पर प्रोफ़ाइल डेटा फ़ेच करें
  // यह सुनिश्चित करता है कि हमारे पास हमेशा सर्वर से नवीनतम डेटा हो
  useEffect(() => {
    fetchUserProfile();
  }, []); // fetchUserProfile को dependency array में जोड़ना एक अच्छी प्रैक्टिस है

  // 4. जब सन्दर्भ से currentUser बदलता है, तो लोकल स्टेट को अपडेट करें
  useEffect(() => {
    if (currentUser) {
      setUserData(currentUser);
    }
  }, [currentUser]);

  // प्रोफाइल मोडल खोलने के लिए हैंडलर
  const handleProfileClick = (e) => {
    e.preventDefault();
    setShowProfileModal(true);
  };

  // मोडल बंद करने और स्टेट रीसेट करने के लिए हैंडलर
  const closeModal = () => {
    setShowProfileModal(false);
    setIsEditing(false);
    setEditedData({});
    setProfileImageFile(null);
  };

  // एडिट मोड को सक्रिय करने के लिए हैंडलर
  const handleEdit = () => {
    setIsEditing(true);
    // एडिटिंग शुरू करते समय वर्तमान डेटा को editedData में सेट करें
    setEditedData({ ...userData });
  };
  
  // बदलावों को रद्द करने के लिए हैंडलर
  const handleCancel = () => {
    setIsEditing(false);
    setEditedData({});
    setProfileImageFile(null);
  };
  
  // इनपुट फ़ील्ड में बदलावों को संभालने के लिए हैंडलर
  const handleInputChange = (field, value) => {
    setEditedData(prev => ({
      ...prev,
      [field]: value
    }));
  };
  
  // इमेज फ़ाइल में बदलाव को संभालने के लिए हैंडलर
  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setProfileImageFile(file);
      // इमेज का प्रीव्यू दिखाने के लिए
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

  // बदलावों को सहेजने के लिए हैंडलर
  const handleSave = async () => {
    if (!currentUser || !currentUser._id) {
      alert("Error: User not found. Please log in again.");
      return;
    }

    const dataToUpdate = {
      name: editedData.name,
      email: editedData.email,
    };

    if (profileImageFile) {
      dataToUpdate.profileImage = profileImageFile;
    }

    const result = await editProfile(currentUser._id, dataToUpdate);

    if (result.success) {
      alert(result.message);
      closeModal();
    } else {
      alert(`Update failed: ${result.message}`);
    }
  };
  
  // लॉगआउट हैंडलर
  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <>
      <div className="header px-0 mx-0 ">
        {/* Navbar */}
        <div className="navbar-custom navbar navbar-expand-lg bg-color shadow-sm px-0 mx-0 pe-5 me-5" style={{ position: "fixed", top: "0px", width: "100%", zIndex: "99" }}>
          <div className="container-fluid px-0">
            <div className="me-auto d-flex gap-2 align-items-center">
              <Link to="#" className="nav-toggleBtn d-md-block d-none">
              </Link>
            </div>
            {/* Navbar nav */}
            <ul className="navbar-nav navbar-right-wrap ms-lg-auto d-flex nav-top-wrap align-items-center ms-4 ms-lg-0 ">
              {/* <li className="dropdown stopevent ms-2">
                <Link to="#" className="btn btn-ghost btn-icon rounded-circle txt-color me-3 border-0" data-bs-auto-close="outside" role="button" id="dropdownNotification" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                  <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="feather notification-icon feather-bell icon-xs">
                    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                  </svg>
                </Link>
                <div style={{ minWidth: "300px" }} className="dropdown-menu dropdown-menu-lg dropdown-menu-end " aria-labelledby="dropdownNotification">
                </div>
              </li> */}
              {/* Profile Dropdown */}
              <li className="dropdown ms-2">
                <Link to="#" className="rounded-circle" role="button" id="dropdownUser" data-bs-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
                  <div className="avatar avatar-md avatar-indicators avatar-online">
                    <img alt="avatar" 
                         src={userData.profileImage ? `${process.env.REACT_APP_API_URL}/${userData.profileImage}` : UserAvatar} 
                         className="rounded-circle" style={{ width: '40px', height: '40px', objectFit: 'cover' }} />
                  </div>
                </Link>
                <div style={{ minWidth: "200px" }} className="dropdown-menu dropdown-menu-end" aria-labelledby="dropdownUser">
                  <div className="px-4 pb-0 pt-2">
                    <div className="lh-1 ">
                      <h5 className="mb-1">{userData.name}</h5>
                      <Link to="#" className="text-inherit fs-6" onClick={handleProfileClick} style={{ cursor: 'pointer' }}>
                        View my profile
                      </Link>
                    </div>
                    <div className=" dropdown-divider mt-3 mb-2" />
                  </div>
                  <ul className="list-unstyled">
                    <li>
                      <Link to="#" className="dropdown-item d-flex align-items-center" onClick={handleProfileClick}>
                        <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="feather feather-user me-2 icon-xxs dropdown-item-icon">
                          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                          <circle cx={12} cy={7} r={4} />
                        </svg>
                        Edit Profile
                      </Link>
                    </li>
                    
                    <li style={{ cursor: "pointer" }} onClick={handleLogout}>
                      <Link to="#" className="dropdown-item">
                       <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="feather feather-settings me-2 icon-xxs dropdown-item-icon"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>

                      Change Password
                      </Link>
                    </li>
                    <li style={{ cursor: "pointer" }} onClick={handleLogout}>
                      <Link to="#" className="dropdown-item">
                        <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="feather feather-power me-2 icon-xxs dropdown-item-icon">
                          <path d="M18.36 6.64a9 9 0 1 1-12.73 0" />
                          <line x1={12} y1={2} x2={12} y2={12} />
                        </svg>
                        Sign Out
                      </Link>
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
                      <button className="btn btn-outline-primary btn-sm position-absolute" style={{ top: '0px', right: '0px' }} onClick={handleEdit}>
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-pencil me-1" viewBox="0 0 16 16">
                           <path d="M12.146.146a.5.5 0 0 1 .708 0l3 3a.5.5 0 0 1 0 .708l-10 10a.5.5 0 0 1-.708 0l-3-3a.5.5 0 0 1 0-.708l10-10zM11.207 2.5L13.5 4.793 4.793 13.5 2.5 11.207 11.207 2.5z"/>
                        </svg>
                        Edit
                      </button>
                    )}

                    <div className="mb-4">
                      <img 
                        src={
                          isEditing && editedData.profileImagePreview 
                          ? editedData.profileImagePreview 
                          : (userData.profileImage ? `${process.env.REACT_APP_API_URL}/${userData.profileImage}` : UserAvatar)
                        } 
                        alt="User Avatar" 
                        className="rounded-circle border border-3 border-light shadow" 
                        style={{ width: '100px', height: '100px', objectFit: 'cover' }}
                      />
                      {isEditing && (
                        <div className="mt-2">
                          <label htmlFor="profileImageInput" className="btn btn-sm btn-light border">Change</label>
                          <input type="file" id="profileImageInput" accept="image/*" style={{ display: 'none' }} onChange={handleImageChange} />
                        </div>
                      )}
                    </div>
                    
                    <div className="mb-4">
                      {isEditing ? (
                        <input type="text" className="form-control text-center fs-4 fw-bold" value={editedData.name || ''} onChange={(e) => handleInputChange('name', e.target.value)} />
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
                            <input type="text" className="form-control form-control-sm" value={editedData.name || ''} onChange={(e) => handleInputChange('name', e.target.value)} />
                          ) : (
                            <span>{userData.name}</span>
                          )}
                        </div>
                      </div>
                      <div className="row mb-3">
                        <div className="col-4"><strong className="text-muted">Email</strong></div>
                        <div className="col-8">
                          {isEditing ? (
                            <input type="email" className="form-control form-control-sm" value={editedData.email || ''} onChange={(e) => handleInputChange('email', e.target.value)} />
                          ) : (
                            <span>{userData.email}</span>
                          )}
                        </div>
                      </div>
                      
                     
                    
                    </div>

                    {isEditing && (
                      <div className="d-flex justify-content-center gap-2 mt-4">
                        <button className="btn btn-success btn-sm px-4" onClick={handleSave} disabled={loading}>
                          {loading ? 'Saving...' : 'Save'}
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