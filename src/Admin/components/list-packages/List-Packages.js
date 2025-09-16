import React, { useState } from 'react';
import axios from 'axios';
import "../../Assets/Css/packages.css"

const AdminPackageManager = () => {
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    features: [''],
    buttonText: '',
    buttonClass: 'btn-outline-primary',
    popular: false,
    durationDays: 30,
    photoLimit: 3,
    listingType: 'Basic',
    supportType: 'Standard'
  });

  const [validationErrors, setValidationErrors] = useState({});
  const [apiResponse, setApiResponse] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleFeatureChange = (index, value) => {
    const newFeatures = [...formData.features];
    newFeatures[index] = value;
    setFormData(prev => ({ ...prev, features: newFeatures }));
  };

  const addFeatureField = () => {
    setFormData(prev => ({
      ...prev,
      features: [...prev.features, '']
    }));
  };

  const removeFeatureField = (index) => {
    if (formData.features.length > 1) {
      const newFeatures = formData.features.filter((_, i) => i !== index);
      setFormData(prev => ({ ...prev, features: newFeatures }));
    }
  };

  const validateForm = () => {
    const errors = {};

    // Name validation
    if (!formData.name) {
      errors.name = 'Package name is required';
    } else if (!['Free', 'Standard', 'Premium', 'Professional'].includes(formData.name)) {
      errors.name = 'Package name must be one of: Free, Standard, Premium, Professional';
    }

    // Price validation
    if (!formData.price) {
      errors.price = 'Price is required';
    } else if (isNaN(formData.price) || parseFloat(formData.price) < 0) {
      errors.price = 'Price must be a valid number greater than or equal to 0';
    }

    // Features validation
    const validFeatures = formData.features.filter(f => f.trim() !== '');
    if (validFeatures.length === 0) {
      errors.features = 'At least one feature is required';
    }

    // Duration validation
    if (!formData.durationDays) {
      errors.durationDays = 'Duration is required';
    } else if (isNaN(formData.durationDays) || parseInt(formData.durationDays) <= 0) {
      errors.durationDays = 'Duration must be a valid number greater than 0';
    }

    // Photo limit validation
    if (!formData.photoLimit) {
      errors.photoLimit = 'Photo limit is required';
    } else if (isNaN(formData.photoLimit) || parseInt(formData.photoLimit) < 0) {
      errors.photoLimit = 'Photo limit must be a valid number greater than or equal to 0';
    }

    // Listing type validation
    if (!formData.listingType) {
      errors.listingType = 'Listing type is required';
    } else if (!['Basic', 'Featured', 'TopFeatured'].includes(formData.listingType)) {
      errors.listingType = 'Listing type must be one of: Basic, Featured, TopFeatured';
    }

    // Button text validation
    if (!formData.buttonText) {
      errors.buttonText = 'Button text is required';
    }

    // Button class validation
    if (!formData.buttonClass) {
      errors.buttonClass = 'Button class is required';
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiResponse(null);
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    try {
      const submitData = {
        ...formData,
        price: parseFloat(formData.price),
        photoLimit: parseInt(formData.photoLimit),
        durationDays: parseInt(formData.durationDays),
        features: formData.features.filter(feature => feature.trim() !== '')
      };

      const response = await axios.post(`${URL}/list-packages/create`, submitData);
      setApiResponse({
        success: true,
        message: 'Package created successfully!',
        data: response.data
      });
    } catch (error) {
      console.error('Error creating package:', error);
      setApiResponse({
        success: false,
        message: error.response?.data?.message || 'Failed to create package',
        errors: error.response?.data?.errors || []
      });
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      price: '',
      features: [''],
      buttonText: '',
      buttonClass: 'btn-outline-primary',
      popular: false,
      durationDays: 30,
      photoLimit: 3,
      listingType: 'Basic',
      supportType: 'Standard'
    });
    setValidationErrors({});
    setApiResponse(null);
  };

  return (
    <div className="container-fluid py-4 package-debugger">
      <div className="row">
        <div className="col-12">
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h1 className="h2 fw-bold text-dark">
              <i className="fas fa-box-open me-2"></i>
              Package Creation Debugger
            </h1>
            <button className="btn btn-outline-secondary" onClick={resetForm}>
              <i className="fas fa-sync me-2"></i>
              Reset Form
            </button>
          </div>

          {apiResponse && (
            <div className={`alert ${apiResponse.success ? 'alert-success' : 'alert-danger'}`}>
              <h5>{apiResponse.success ? 'Success!' : 'Error!'}</h5>
              <p>{apiResponse.message}</p>
              {apiResponse.errors && apiResponse.errors.length > 0 && (
                <ul>
                  {apiResponse.errors.map((error, index) => (
                    <li key={index}>{error}</li>
                  ))}
                </ul>
              )}
            </div>
          )}

          <div className="row">
            <div className="col-lg-8">
              <div className="card custom-card">
                <div className="card-header custom-card-header">
                  <h5 className="mb-0">
                    <i className="fas fa-plus-circle me-2"></i>
                    Create New Package
                  </h5>
                </div>
                <div className="card-body">
                  <form onSubmit={handleSubmit}>
                    <div className="form-section custom-form-section">
                      <h6 className="mb-3">
                        <i className="fas fa-info-circle me-2"></i>
                        Basic Information
                      </h6>
                      <div className="row mb-3">
                        <div className="col-md-6">
                          <label className="form-label">Package Name *</label>
                          <select
                            className={`form-select ${validationErrors.name ? 'is-invalid' : ''}`}
                            name="name"
                            value={formData.name}
                            onChange={handleInputChange}
                            required
                          >
                            <option value="">Select a package name</option>
                            <option value="Free">Free</option>
                            <option value="Standard">Standard</option>
                            <option value="Premium">Premium</option>
                            <option value="Professional">Professional</option>
                          </select>
                          {validationErrors.name && (
                            <div className="invalid-feedback">{validationErrors.name}</div>
                          )}
                        </div>
                        <div className="col-md-6">
                          <label className="form-label">Price (ZAR) *</label>
                          <input
                            type="number"
                            className={`form-control ${validationErrors.price ? 'is-invalid' : ''}`}
                            name="price"
                            value={formData.price}
                            onChange={handleInputChange}
                            min="0"
                            step="0.01"
                            required
                          />
                          {validationErrors.price && (
                            <div className="invalid-feedback">{validationErrors.price}</div>
                          )}
                        </div>
                      </div>
                      
                      <div className="row mb-3">
                        <div className="col-md-6">
                          <label className="form-label">Duration (Days) *</label>
                          <input
                            type="number"
                            className={`form-control ${validationErrors.durationDays ? 'is-invalid' : ''}`}
                            name="durationDays"
                            value={formData.durationDays}
                            onChange={handleInputChange}
                            min="1"
                            required
                          />
                          {validationErrors.durationDays && (
                            <div className="invalid-feedback">{validationErrors.durationDays}</div>
                          )}
                        </div>
                        <div className="col-md-6">
                          <label className="form-label">Photo Limit *</label>
                          <input
                            type="number"
                            className={`form-control ${validationErrors.photoLimit ? 'is-invalid' : ''}`}
                            name="photoLimit"
                            value={formData.photoLimit}
                            onChange={handleInputChange}
                            min="0"
                            required
                          />
                          {validationErrors.photoLimit && (
                            <div className="invalid-feedback">{validationErrors.photoLimit}</div>
                          )}
                        </div>
                      </div>
                      
                      <div className="row mb-3">
                        <div className="col-md-6">
                          <label className="form-label">Listing Type *</label>
                          <select
                            className={`form-select ${validationErrors.listingType ? 'is-invalid' : ''}`}
                            name="listingType"
                            value={formData.listingType}
                            onChange={handleInputChange}
                            required
                          >
                            <option value="Basic">Basic</option>
                            <option value="Featured">Featured</option>
                            <option value="TopFeatured">Top Featured</option>
                          </select>
                          {validationErrors.listingType && (
                            <div className="invalid-feedback">{validationErrors.listingType}</div>
                          )}
                        </div>
                        <div className="col-md-6">
                          <label className="form-label">Support Type</label>
                          <select
                            className="form-select"
                            name="supportType"
                            value={formData.supportType}
                            onChange={handleInputChange}
                          >
                            <option value="Standard">Standard</option>
                            <option value="Priority">Priority</option>
                            <option value="Dedicated">Dedicated</option>
                          </select>
                        </div>
                      </div>
                    </div>
                    
                    <div className="form-section custom-form-section">
                      <h6 className="mb-3">
                        <i className="fas fa-list me-2"></i>
                        Features *
                      </h6>
                      {formData.features.map((feature, index) => (
                        <div key={index} className="input-group mb-2">
                          <input
                            type="text"
                            className="form-control"
                            value={feature}
                            onChange={(e) => handleFeatureChange(index, e.target.value)}
                            placeholder={`Feature ${index + 1}`}
                          />
                          {formData.features.length > 1 && (
                            <button
                              type="button"
                              className="btn btn-outline-danger no-hover"
                              onClick={() => removeFeatureField(index)}
                            >
                              <i className="fas fa-times"></i>
                            </button>
                          )}
                        </div>
                      ))}
                      <button
                        type="button"
                        className="btn btn-outline-secondary btn-sm no-hover"
                        onClick={addFeatureField}
                      >
                        <i className="fas fa-plus me-1"></i>
                        Add Feature
                      </button>
                      {validationErrors.features && (
                        <div className="text-danger mt-2">{validationErrors.features}</div>
                      )}
                    </div>
                    
                    <div className="form-section custom-form-section">
                      <h6 className="mb-3">
                        <i className="fas fa-toggle-on me-2"></i>
                        Options
                      </h6>
                      <div className="row mb-3">
                        <div className="col-md-6">
                          <label className="form-label">Button Text *</label>
                          <input
                            type="text"
                            className={`form-control ${validationErrors.buttonText ? 'is-invalid' : ''}`}
                            name="buttonText"
                            value={formData.buttonText}
                            onChange={handleInputChange}
                            required
                          />
                          {validationErrors.buttonText && (
                            <div className="invalid-feedback">{validationErrors.buttonText}</div>
                          )}
                        </div>
                        <div className="col-md-6">
                          <label className="form-label">Button Class *</label>
                          <select
                            className={`form-select ${validationErrors.buttonClass ? 'is-invalid' : ''}`}
                            name="buttonClass"
                            value={formData.buttonClass}
                            onChange={handleInputChange}
                            required
                          >
                            <option value="btn-outline-primary">Outline Primary</option>
                            <option value="btn-primary">Primary</option>
                            <option value="btn-outline-secondary">Outline Secondary</option>
                            <option value="btn-secondary">Secondary</option>
                            <option value="btn-outline-success">Outline Success</option>
                            <option value="btn-success">Success</option>
                          </select>
                          {validationErrors.buttonClass && (
                            <div className="invalid-feedback">{validationErrors.buttonClass}</div>
                          )}
                        </div>
                      </div>
                      
                      <div className="form-check form-switch mb-3">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          name="popular"
                          checked={formData.popular}
                          onChange={handleInputChange}
                        />
                        <label className="form-check-label">Mark as Popular</label>
                      </div>
                    </div>
                    
                    <div className="d-grid gap-2">
                      <button 
                        type="submit" 
                        className="btn btn-primary no-hover"
                        disabled={isLoading}
                      >
                        {isLoading ? (
                          <>
                            <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                            Creating Package...
                          </>
                        ) : (
                          <>
                            <i className="fas fa-check-circle me-2"></i>
                            Create Package
                          </>
                        )}
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
            
            <div className="col-lg-4">
              <div className="card custom-card">
                <div className="card-header custom-card-header">
                  <h5 className="mb-0">
                    <i className="fas fa-bug me-2"></i>
                    Validation Debugger
                  </h5>
                </div>
                <div className="card-body">
                  {Object.keys(validationErrors).length === 0 ? (
                    <p className="text-muted">No validation errors detected.</p>
                  ) : (
                    <div>
                      <h6 className="text-danger">Validation Errors:</h6>
                      <ul className="list-group">
                        {Object.entries(validationErrors).map(([field, error]) => (
                          <li key={field} className="list-group-item list-group-item-danger">
                            <strong>{field}:</strong> {error}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="card custom-card mt-4">
                <div className="card-header custom-card-header">
                  <h5 className="mb-0">
                    <i className="fas fa-lightbulb me-2"></i>
                    Common Validation Issues
                  </h5>
                </div>
                <div className="card-body">
                  <ul className="list-group list-group-flush">
                    <li className="list-group-item">
                      <i className="fas fa-exclamation-circle text-danger me-2"></i>
                      <strong>Missing required fields</strong> - All fields marked with * are required
                    </li>
                    <li className="list-group-item">
                      <i className="fas fa-exclamation-circle text-danger me-2"></i>
                      <strong>Invalid package name</strong> - Must be one of: Free, Standard, Premium, Professional
                    </li>
                    <li className="list-group-item">
                      <i className="fas fa-exclamation-circle text-danger me-2"></i>
                      <strong>Invalid listing type</strong> - Must be one of: Basic, Featured, TopFeatured
                    </li>
                    <li className="list-group-item">
                      <i className="fas fa-exclamation-circle text-danger me-2"></i>
                      <strong>Empty features</strong> - At least one feature is required
                    </li>
                    <li className="list-group-item">
                      <i className="fas fa-exclamation-circle text-danger me-2"></i>
                      <strong>Duplicate package name</strong> - Package with same name already exists
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPackageManager;