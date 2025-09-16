import React, { useState, useContext } from 'react';
import "../../Assets/Css/style.css";
import { MyContext }  from "../../../context/Context"

const UploadServices = () => {
  const { createService, createServiceScope, loading, error } = useContext(MyContext);
  const [serviceType, setServiceType] = useState('');
  const [servicePrice, setServicePrice] = useState('');
  const [serviceScope, setServiceScope] = useState('');
  const [scopePrice, setScopePrice] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleServiceSubmit = async () => {
    if (!serviceType || !servicePrice) {
      alert('Please fill both Service Type and Price fields');
      return;
    }
    
    try {
      await createService({ 
        servicetype: serviceType, 
        price: parseFloat(servicePrice) 
      });
      setSuccessMessage('Service created successfully!');
      setServiceType('');
      setServicePrice('');
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      // Error is already handled in context
    }
  };

  const handleScopeSubmit = async () => {
    if (!serviceScope || !scopePrice) {
      alert('Please fill both Service Scope and Price fields');
      return;
    }
    
    try {
      await createServiceScope({ 
        ServiceScope: serviceScope, 
        price: parseFloat(scopePrice) 
      });
      setSuccessMessage('Service scope created successfully!');
      setServiceScope('');
      setScopePrice('');
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      // Error is already handled in context
    }
  };

  return (
    <div className="container-fluid upload-services-container">
      <h2 className='homeS py-4 text-center'>Create Service</h2> 
      {error && (
        <div className="alert alert-danger text-center">
          Error: {error}
        </div>
      )}
      {successMessage && (
        <div className="alert alert-success text-center">
          {successMessage}
        </div>
      )}
      <div className="row justify-content-center align-items-center">
        <div className="col-12 col-md-8 col-lg-8">
          <div className="card shadow-sm upload-services-card">
            <div className="card-body upload-services-card-body">
              <div>
                {/* Service Type Section */}
                <div className="upload-services-form-group">
                  <label className="form-label upload-services-label">
                    Service Type :
                  </label>
                  <div className="row g-2">
                    <div className="col-8 col-sm-9">
                      <input
                        type="text"
                        className="form-control shadow-none upload-services-input"
                        placeholder="Enter Service Type"
                        value={serviceType}
                        onChange={(e) => setServiceType(e.target.value)}
                        disabled={loading}
                      />
                    </div>
                    <div className="col-4 col-sm-3">
                      <button
                        type="button"
                        className="btn w-100 d-flex align-items-center justify-content-center gap-1 upload-services-btn"
                        onClick={handleServiceSubmit}
                        disabled={loading}
                      >
                        {loading ? (
                          <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                        ) : (
                          <>
                            <i className="fas fa-upload"></i>
                            <span className="d-none d-sm-inline">Create</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
                
                {/* Service Price Section */}
                <div className="upload-services-form-group">
                  <label className="form-label upload-services-label">
                    Price :
                  </label>
                  <div className="row g-2">
                    <div className="col-8 col-sm-9">
                      <input
                        type="number"
                        className="form-control shadow-none upload-services-input"
                        placeholder="Enter Price"
                        value={servicePrice}
                        onChange={(e) => setServicePrice(e.target.value)}
                        disabled={loading}
                      />
                    </div>
                  </div>
                </div>
                
                {/* Divider */}
                <div className="my-4 border-bottom"></div>
                
                {/* Service Scope Section */}
                <div className="upload-services-form-group">
                  <label className="form-label upload-services-label">
                    Service Scope :
                  </label>
                  <div className="row g-2">
                    <div className="col-8 col-sm-9">
                      <input
                        type="text"
                        className="form-control shadow-none upload-services-input"
                        placeholder="Enter Service Scope"
                        value={serviceScope}
                        onChange={(e) => setServiceScope(e.target.value)}
                        disabled={loading}
                      />
                    </div>
                    <div className="col-4 col-sm-3">
                      <button
                        type="button"
                        className="btn w-100 d-flex align-items-center justify-content-center gap-1 upload-services-btn"
                        onClick={handleScopeSubmit}
                        disabled={loading}
                      >
                        {loading ? (
                          <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                        ) : (
                          <>
                            <i className="fas fa-upload"></i>
                            <span className="d-none d-sm-inline">Create</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
                
                {/* Scope Price Section */}
                <div className="upload-services-form-group">
                  <label className="form-label upload-services-label">
                   Price :
                  </label>
                  <div className="row g-2">
                    <div className="col-8 col-sm-9">
                      <input
                        type="number"
                        className="form-control shadow-none upload-services-input"
                        placeholder="Enter Service Price"
                        value={scopePrice}
                        onChange={(e) => setScopePrice(e.target.value)}
                        disabled={loading}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UploadServices;