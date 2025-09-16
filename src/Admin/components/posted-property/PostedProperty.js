import React, { useContext, useEffect, useState } from 'react';
import { MyContext } from '../../../context/Context';
import "../../Assets/Css/postedProperty.css";
import Modal from 'react-bootstrap/Modal';

function PostedProperty() {
  const { properties, loading, error, updatePropertyStatus, getAllProperties } = useContext(MyContext);
  const [showModal, setShowModal] = useState(false);
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [localProperties, setLocalProperties] = useState([]);
  const [showImageModal, setShowImageModal] = useState(false);
  const [selectedImage, setSelectedImage] = useState('');
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  // Add your backend base URL here
  const BASE_URL = "http://your-backend-domain.com"; // Replace with your actual backend URL

  useEffect(() => {
    getAllProperties();
  },[]);

  useEffect(() => {
    if (properties) {
      setLocalProperties(properties);
    }
  }, [properties]);

  const handleApprove = async (id) => {
    try {
      await updatePropertyStatus(id, "approved");
      setLocalProperties(prev => prev.map(prop => 
        prop._id === id ? { ...prop, verifyStatus: "approved" } : prop
      ));
      if (selectedProperty?._id === id) {
        setSelectedProperty(prev => ({ ...prev, verifyStatus: "approved" }));
      }
    } catch (err) {
      console.error("Approval failed:", err);
    }
  };

  const handleReject = async (id) => {
    try {
      await updatePropertyStatus(id, "rejected");
      setLocalProperties(prev => prev.map(prop => 
        prop._id === id ? { ...prop, verifyStatus: "rejected" } : prop
      ));
      if (selectedProperty?._id === id) {
        setSelectedProperty(prev => ({ ...prev, verifyStatus: "rejected" }));
      }
    } catch (err) {
      console.error("Rejection failed:", err);
    }
  };

  const handleView = (property) => {
    setSelectedProperty(property);
    setCurrentImageIndex(0); // Reset to first image
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedProperty(null);
    setCurrentImageIndex(0);
  };

  const openImageModal = (imageUrl) => {
    setSelectedImage(imageUrl);
    setShowImageModal(true);
  };

  const closeImageModal = () => {
    setShowImageModal(false);
    setSelectedImage('');
  };

  // Image slider functions
  const goToPrevious = () => {
    if (selectedProperty?.Photo?.length > 0) {
      setCurrentImageIndex(prev => 
        prev === 0 ? selectedProperty.Photo.length - 1 : prev - 1
      );
    }
  };

  const goToNext = () => {
    if (selectedProperty?.Photo?.length > 0) {
      setCurrentImageIndex(prev => 
        prev === selectedProperty.Photo.length - 1 ? 0 : prev + 1
      );
    }
  };

  const goToSlide = (index) => {
    setCurrentImageIndex(index);
  };

  const tableHeaders = [
    "S.No", "Location", "City", "Property Title", "Type", 
    "Floor", "Construction Phase", "Construction Date", 
    "Address", "Description", "Price", "Maintenance", 
    "Images", "Status", "View", "Action"
  ];
const URL = process.env.REACT_APP_API_URL

  return (
    <div className="container-fluid py-4">
      <div className='text-center mb-5'>
        <h2 className='homeS'>Posted Properties</h2>
      </div>

      {loading && <div className="text-center">Loading properties...</div>}
      {error && <div className="alert alert-danger">{error}</div>}

      <div className="row">
        <div className="col-12">
          <div className="table-responsive">
            <table className="table table-striped table-hover text-center">
              <thead>
                <tr>
                  {tableHeaders.map((header) => (
                    <th 
                      key={header}
                      style={{
                        minWidth: header === 'Address' ? '200px' : 
                                header === 'Description' ? '150px' :
                                header === 'Property Title' ? '150px' :
                                header === 'Images' ? '120px' :
                                header === 'Action' ? '150px' :
                                header === 'View' ? '80px' : '100px',
                        whiteSpace: 'nowrap'
                      }}
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {localProperties.length > 0 ? (
                  localProperties.map((property, index) => (
                    <tr key={property._id}>
                      <td className="text-center" style={{ minWidth: '60px' }}>{index + 1}</td>
                      <td style={{ minWidth: '100px' }}>{property.location}</td>
                      <td style={{ minWidth: '100px' }}>{property.city}</td>
                      <td style={{ minWidth: '150px', maxWidth: '150px', wordWrap: 'break-word' }}>
                        {property.propertyTitle}
                      </td>
                      <td style={{ minWidth: '100px' }}>{property.propertyType}</td>
                      <td className="text-center" style={{ minWidth: '80px' }}>{property.Floor}</td>
                      <td style={{ minWidth: '120px' }}>{property.ConstructionPhase}</td>
                      <td style={{ minWidth: '120px' }}>{property.DateOfconstruction}</td>
                      <td style={{ 
                        minWidth: '200px', 
                        maxWidth: '200px', 
                        wordWrap: 'break-word',
                        whiteSpace: 'normal'
                      }}>
                        {property.Address}
                      </td>
                      <td style={{ 
                        minWidth: '150px', 
                        maxWidth: '150px', 
                        wordWrap: 'break-word',
                        whiteSpace: 'normal'
                      }}>
                        {property.Description}
                      </td>
                      <td style={{ minWidth: '100px' }}>
                        {property.ExpectedPrice || property['Equete@Price']}
                      </td>
                      <td style={{ minWidth: '100px' }}>{property.MaintenanceCharges}</td>
                      <td style={{ minWidth: '120px' }}>
                        <div className="property-images">
                          {property.Photo && property.Photo.length > 0 ? (
                            <div className="d-flex flex-wrap">
                              {property.Photo.slice(0, 6).map((img, idx) => (
                                <img
                                  key={idx}
                                  src={`${URL}${img}`}
                                  alt={`Property ${idx + 1}`}
                                  className="img-thumbnail mr-1 mb-1 cursor-pointer"
                                  style={{ 
                                    width: '30px', 
                                    height: '30px', 
                                    objectFit: 'cover',
                                    cursor: 'pointer'
                                  }}
                                  onClick={() => openImageModal(`${URL}${img}`)}
                                  onError={(e) => {
                                    e.target.onerror = null;
                                    e.target.src = 'https://via.placeholder.com/30';
                                  }}
                                />
                              ))}
                              {property.Photo.length > 3 && (
                                <span 
                                  className="badge badge-dark ml-1 cursor-pointer"
                                  onClick={() => openImageModal(`${URL}${property.Photo[0]}`)}
                                >
                                  +{property.Photo.length - 3}
                                </span>
                              )}
                            </div>
                          ) : (
                            <span className="badge badge-dark">No images</span>
                          )}
                        </div>
                      </td>
                      <td style={{ minWidth: '100px' }}>
                        <span className={`badge ${
                          property.verifyStatus === 'approved' ? 'bg-success' : 
                          property.verifyStatus === 'rejected' ? 'bg-danger' : 'bg-warning'
                        } text-white`}>
                          {property.verifyStatus === 'approved' ? 'Approved' : 
                           property.verifyStatus === 'rejected' ? 'Rejected' : 'Pending'}
                        </span>
                      </td>
                      <td style={{ minWidth: '80px' }}>
                        <button
                          className="btn btn-sm"
                          style={{ backgroundColor: "#1D7BA9", color: "white" }}
                          onClick={() => handleView(property)}
                          title="View Details"
                        >
                          View
                        </button>
                      </td>
                      <td style={{ minWidth: '150px' }}>
                        <div className="btn-group">
                          <button
                            className="btn btn-sm btn-success mx-2"
                            onClick={() => handleApprove(property._id)}
                            disabled={property.verifyStatus === 'approved'}
                            title="Approve Property"
                          >
                            Approve
                          </button>
                          <button
                            className="btn btn-sm btn-danger mx-2"
                            onClick={() => handleReject(property._id)}
                            disabled={property.verifyStatus === 'rejected'}
                            title="Reject Property"
                          >
                            Reject
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={tableHeaders.length} className="text-center">
                      {!loading && 'No properties found'}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Property Details Modal with Image Slider */}
      <Modal show={showModal} onHide={closeModal} size="xl" centered>
        <Modal.Header closeButton>
          <Modal.Title>Property Details</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="row">
            {/* Image Slider Section */}
            {selectedProperty?.Photo && selectedProperty.Photo.length > 0 && (
              <div className="col-12 mb-4">
                <div className="card">
                  <div className="card-header">
                    <h6 className="mb-0">Property Images ({selectedProperty.Photo.length} images)</h6>
                  </div>
                  <div className="card-body">
                    {/* Main Image Display */}
                    <div className="position-relative mb-3" style={{ height: '400px' }}>
                      <img
                        src={`${URL}${selectedProperty.Photo[currentImageIndex]}`}
                        alt={`Property ${currentImageIndex + 1}`}
                        className="w-100 h-100"
                        style={{ 
                          objectFit: 'cover',
                          borderRadius: '8px'
                        }}
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = 'https://via.placeholder.com/800x400?text=Image+Not+Available';
                        }}
                      />
                      
                      {/* Navigation Arrows */}
                      {selectedProperty.Photo.length > 1 && (
                        <>
                          <button
                            className="btn btn-dark position-absolute"
                            style={{
                              left: '10px',
                              top: '50%',
                              transform: 'translateY(-50%)',
                              opacity: '0.8',
                              zIndex: 1
                            }}
                            onClick={goToPrevious}
                          >
                            &#8249;
                          </button>
                          <button
                            className="btn btn-dark position-absolute"
                            style={{
                              right: '10px',
                              top: '50%',
                              transform: 'translateY(-50%)',
                              opacity: '0.8',
                              zIndex: 1
                            }}
                            onClick={goToNext}
                          >
                            &#8250;
                          </button>
                        </>
                      )}
                      
                      {/* Image Counter */}
                      <div
                        className="position-absolute bg-dark text-white px-2 py-1 rounded"
                        style={{
                          bottom: '10px',
                          right: '10px',
                          fontSize: '12px',
                          opacity: '0.8'
                        }}
                      >
                        {currentImageIndex + 1} / {selectedProperty.Photo.length}
                      </div>
                    </div>

                    {/* Thumbnail Navigation */}
                    <div className="d-flex flex-wrap justify-content-center">
                      {selectedProperty.Photo.slice(0, 12).map((img, idx) => (
                        <img
                          key={idx}
                          src={`${URL}${img}`}
                          alt={`Thumbnail ${idx + 1}`}
                          className={`img-thumbnail mx-1 mb-2 cursor-pointer ${
                            idx === currentImageIndex ? 'border-primary' : ''
                          }`}
                          style={{ 
                            width: '60px', 
                            height: '60px', 
                            objectFit: 'cover',
                            cursor: 'pointer',
                            borderWidth: idx === currentImageIndex ? '3px' : '1px'
                          }}
                          onClick={() => goToSlide(idx)}
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = 'https://via.placeholder.com/60';
                          }}
                        />
                      ))}
                      {selectedProperty.Photo.length > 12 && (
                        <div 
                          className="d-flex align-items-center justify-content-center bg-light border rounded mx-1 mb-2"
                          style={{ width: '60px', height: '60px', fontSize: '12px' }}
                        >
                          +{selectedProperty.Photo.length - 12} more
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Property Details */}
            <div className="col-md-6">
              <div className="card mb-3">
                <div className="card-header">
                  <h6 className="mb-0">Basic Information</h6>
                </div>
                <div className="card-body">
                  <p><strong>Property Title:</strong> {selectedProperty?.propertyTitle}</p>
                  <p><strong>Type:</strong> {selectedProperty?.propertyType}</p>
                  <p><strong>Location:</strong> {selectedProperty?.location}</p>
                  <p><strong>City:</strong> {selectedProperty?.city}</p>
                  <p><strong>Floor:</strong> {selectedProperty?.Floor}</p>
                  <p><strong>Status:</strong> 
                    <span className={`badge ml-2 ${
                      selectedProperty?.verifyStatus === 'approved' ? 'bg-success' : 
                      selectedProperty?.verifyStatus === 'rejected' ? 'bg-danger' : 'bg-warning'
                    } text-white`}>
                      {selectedProperty?.verifyStatus === 'approved' ? 'Approved' : 
                       selectedProperty?.verifyStatus === 'rejected' ? 'Rejected' : 'Pending'}
                    </span>
                  </p>
                </div>
              </div>
            </div>
            
            <div className="col-md-6">
              <div className="card mb-3">
                <div className="card-header">
                  <h6 className="mb-0">Construction Details</h6>
                </div>
                <div className="card-body">
                  <p><strong>Construction Phase:</strong> {selectedProperty?.ConstructionPhase}</p>
                  <p><strong>Construction Date:</strong> {selectedProperty?.DateOfconstruction}</p>
                  <p><strong>Expected Price:</strong> {selectedProperty?.ExpectedPrice || selectedProperty?.['Equete@Price']}</p>
                  <p><strong>Maintenance Charges:</strong> {selectedProperty?.MaintenanceCharges}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="card mb-3">
            <div className="card-header">
              <h6 className="mb-0">Address & Description</h6>
            </div>
            <div className="card-body">
              <p><strong>Address:</strong></p>
              <p className="text-muted">{selectedProperty?.Address}</p>
              <p><strong>Description:</strong></p>
              <p className="text-muted">{selectedProperty?.Description}</p>
            </div>
          </div>

        </Modal.Body>
        <Modal.Footer>
          <div className="btn-group mr-auto">
            <button
              className="btn btn-success mx-2"
              onClick={() => handleApprove(selectedProperty?._id)}
              disabled={selectedProperty?.verifyStatus === 'approved'}
            >
              Approve
            </button>
            <button
              className="btn btn-danger mx-2"
              onClick={() => handleReject(selectedProperty?._id)}
              disabled={selectedProperty?.verifyStatus === 'rejected'}
            >
              Reject
            </button>
          </div>
          <button type="button" className="btn btn-secondary" onClick={closeModal}>
            Close
          </button>
        </Modal.Footer>
      </Modal>

      {/* Image Viewer Modal - Keep this for table thumbnail clicks */}
      <Modal show={showImageModal} onHide={closeImageModal} centered size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Property Image</Modal.Title>
        </Modal.Header>
        <Modal.Body className="text-center">
          <img 
            src={selectedImage} 
            alt="Enlarged Property"
            className="img-fluid"
            style={{ maxHeight: '70vh', width: 'auto' }}
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://via.placeholder.com/800x600?text=Image+Not+Available';
            }}
          />
        </Modal.Body>
        <Modal.Footer>
          <button className="btn btn-secondary" onClick={closeImageModal}>
            Close
          </button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

export default PostedProperty;