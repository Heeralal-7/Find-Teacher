import React, { useState, useContext } from 'react';
import { MyContext } from '../../../context/Context';

const CreateMoverService = () => {
  const { createCityFrom, loading, createCityTo, createPropertySize } = useContext(MyContext);
  
  // Input states
  const [cityFromInput, setCityFromInput] = useState('');
  const [cityToInput, setCityToInput] = useState('');
  const [propertySizeInput, setPropertySizeInput] = useState('');
  
  // Separate messages for each form
  const [successMessageFrom, setSuccessMessageFrom] = useState('');
  const [errorMessageFrom, setErrorMessageFrom] = useState('');
  
  const [successMessageTo, setSuccessMessageTo] = useState('');
  const [errorMessageTo, setErrorMessageTo] = useState('');
  
  const [successMessageSize, setSuccessMessageSize] = useState('');
  const [errorMessageSize, setErrorMessageSize] = useState('');

  const handleCityFromSubmit = async (e) => {
    e.preventDefault();
    const trimmedInput = cityFromInput.trim();
    if (!trimmedInput) return;
    
    // Reset only this form's messages
    setSuccessMessageFrom('');
    setErrorMessageFrom('');
    
    try {
      const result = await createCityFrom(trimmedInput);
      
      if (result.success) {
        setSuccessMessageFrom('City created successfully!');
        setCityFromInput('');
        
        setTimeout(() => setSuccessMessageFrom(''), 3000);
      } else {
        setErrorMessageFrom(result.message || 'Failed to create city');
      }
    } catch (error) {
      setErrorMessageFrom('An unexpected error occurred');
    }
  };

  const handleCityToSubmit = async (e) => {
    e.preventDefault();
    const trimmedInput = cityToInput.trim();
    if (!trimmedInput) return;
    
    setSuccessMessageTo('');
    setErrorMessageTo('');
    
    try {
      const result = await createCityTo(trimmedInput);
      
      if (result.success) {
        setSuccessMessageTo('City to created successfully!');
        setCityToInput('');
        
        setTimeout(() => setSuccessMessageTo(''), 3000);
      } else {
        setErrorMessageTo(result.message || 'Failed to create city');
      }
    } catch (error) {
      setErrorMessageTo('An unexpected error occurred');
    }
  };

  const handlePropertySizeSubmit = async (e) => {
    e.preventDefault();
    const trimmedInput = propertySizeInput.trim();
    if (!trimmedInput) return;
    
    setSuccessMessageSize('');
    setErrorMessageSize('');
    
    try {
      const result = await createPropertySize(trimmedInput);
      
      if (result.success) {
        setSuccessMessageSize('Property Size created successfully!');
        setPropertySizeInput('');
        
        setTimeout(() => setSuccessMessageSize(''), 3000);
      } else {
        setErrorMessageSize(result.message || 'Failed to create property size');
      }
    } catch (error) {
      setErrorMessageSize('An unexpected error occurred');
    }
  };

  return (
    <div className="container my-5 pt-5">
      <h2 className="pt-2 pb-4 fw-bold text-center" style={{ color: "#1D7BA9" }}>
        Packer Mover Services
      </h2>
      <div className="row justify-content-center">
        {/* City From Section */}
        <div className="col-md-6">
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4">
              <h3 className="card-title mb-4 text-primary fs-5">
                Add New City From
              </h3>

              {successMessageFrom && (
                <div className="alert alert-success">
                  {successMessageFrom}
                </div>
              )}
              
              {errorMessageFrom && (
                <div className="alert alert-danger">
                  {errorMessageFrom}
                </div>
              )}

              <form onSubmit={handleCityFromSubmit}>
                <div className="mb-4">
                  <label htmlFor="cityFromInput" className="form-label fw-medium text-secondary">
                    City From :
                  </label>
                  <input
                    type="text"
                    className="form-control shadow-none border-bottom border-2 border-top-0 border-start-0 border-end-0 rounded-0 p-2"
                    id="cityFromInput"
                    placeholder="Enter City From"
                    value={cityFromInput}
                    onChange={(e) => setCityFromInput(e.target.value)}
                    required
                  />
                </div>
                <div className="d-grid mt-4">
                  <button
                    type="submit"
                    className="btn btn-primary btn-lg py-2 fw-medium"
                    disabled={loading}
                  >
                    {loading ? 'Creating...' : 'Create'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* City To Section */}
        <div className="row py-5 justify-content-center">
          <div className="col-md-6">
            <div className="card border-0 shadow-sm">
              <div className="card-body p-4">
                <h3 className="card-title mb-4 text-primary fs-5">
                  Add New City To
                </h3>
                
              {successMessageTo && (
                <div className="alert alert-success">
                  {successMessageTo}
                </div>
              )}
              
              {errorMessageTo && (
                <div className="alert alert-danger">
                  {errorMessageTo}
                </div>
              )}

                <form onSubmit={handleCityToSubmit}>
                  <div className="mb-4">
                    <label htmlFor="cityToInput" className="form-label fw-medium text-secondary">
                      City To:
                    </label>
                    <input
                      type="text"
                      className="form-control shadow-none border-bottom border-2 border-top-0 border-start-0 border-end-0 rounded-0 p-2"
                      id="cityToInput"
                      placeholder="Enter City To"
                      value={cityToInput}
                      onChange={(e) => setCityToInput(e.target.value)}
                      required
                    />
                  </div>

                  <div className="d-grid mt-4">
                    <button
                      type="submit"
                      className="btn btn-primary btn-lg py-2 fw-medium"
                      disabled={loading}
                    >
                    {loading ? 'Creating...' : 'Create'} 
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* Property Size Section */}
        <div className="col-md-6">
          <div className="card border-0 shadow-sm">
            <div className="card-body p-4">
              <h3 className="card-title mb-4 text-primary fs-5">
                Add New Property Size
              </h3>
              
              {successMessageSize && (
                <div className="alert alert-success">
                  {successMessageSize}
                </div>
              )}
              
              {errorMessageSize && (
                <div className="alert alert-danger">
                  {errorMessageSize}
                </div>
              )}

              <form onSubmit={handlePropertySizeSubmit}>
                <div className="mb-4">
                  <label htmlFor="propertySizeInput" className="form-label fw-medium text-secondary">
                    Property Size :
                  </label>
                  <input
                    type="text"
                    className="form-control shadow-none border-bottom border-2 border-top-0 border-start-0 border-end-0 rounded-0 p-2"
                    id="propertySizeInput"
                    placeholder="Enter Property Size"
                    value={propertySizeInput}
                    onChange={(e) => setPropertySizeInput(e.target.value)}
                    required
                  />
                </div>

                <div className="d-grid mt-4">
                  <button
                    type="submit"
                    className="btn btn-primary btn-lg py-2 fw-medium"
                    disabled={loading}
                  >
                    {loading ? 'Creating...' : 'Create'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateMoverService;