import React, { useState, useContext } from 'react';
import { MyContext } from '../../../context/Context';

const AboutUs = () => {
  const { createAboutUs, loading, error, setError } = useContext(MyContext);
  
  const [faqData, setFaqData] = useState({
    whoIsTrust: '',
    whatWeDo: '',
    paymentMethods: '',
    modifyOrder: '',
    trackOrder: '',
    returnPolicy: ''
  });

  const [successMessage, setSuccessMessage] = useState('');

  const handleInputChange = (field, value) => {
    setFaqData(prev => ({ ...prev, [field]: value }));
    if (error) setError(null);
    if (successMessage) setSuccessMessage('');
  };

  const handleReset = () => {
    setFaqData({
      whoIsTrust: '',
      whatWeDo: '',
      paymentMethods: '',
      modifyOrder: '',
      trackOrder: '',
      returnPolicy: ''
    });
    setError(null);
    setSuccessMessage('');
  };

  const handleIndividualCreate = async (field) => {
    setError(null);
    setSuccessMessage('');
    
    if (!faqData[field]) {
      setError(`Please fill in the ${field} field before creating.`);
      return;
    }

    const result = await createAboutUs(field, [faqData[field]]);
    
    if (result.success) {
      // Clear only the specific field that was created
      setFaqData(prev => ({ ...prev, [field]: '' }));
      setSuccessMessage(`${getFieldLabel(field)} created successfully!`);
    }
  };

  // Helper to get display names for fields
  const getFieldLabel = (field) => {
    const labels = {
      whoIsTrust: "Who is Trust",
      whatWeDo: "What we do",
      paymentMethods: "Payment Methods",
      modifyOrder: "Modify/Cancel Order",
      trackOrder: "Track Order",
      returnPolicy: "Return Policy"
    };
    return labels[field] || field;
  };

  return (
    <div className="container-fluid py-4 mt-5">
      <div className="row">
        <div className="col-12">
          <div className="card shadow-sm">
            <div className="card-header text-white" style={{backgroundColor:"#1D79A7"}}>
              <h2 className="mb-0">
                <i className="fas fa-question-circle me-2"></i>
                FAQ Management
              </h2>
            </div>
            <div className="card-body">
              
              {/* Success Message */}
              {successMessage && (
                <div className="alert alert-success alert-dismissible fade show" role="alert">
                  <i className="fas fa-check-circle me-2"></i>
                  {successMessage}
                  <button 
                    type="button" 
                    className="btn-close" 
                    onClick={() => setSuccessMessage('')}
                  ></button>
                </div>
              )}

              {/* Error Message */}
              {error && (
                <div className="alert alert-danger alert-dismissible fade show" role="alert">
                  <i className="fas fa-exclamation-circle me-2"></i>
                  {error}
                  <button 
                    type="button" 
                    className="btn-close" 
                    onClick={() => setError(null)}
                  ></button>
                </div>
              )}

              <div>
                {/* Who is Trust */}
                <div className="row mb-4">
                  <div className="col-md-8">
                    <div className="form-group">
                      <label htmlFor="whoIsTrust" className="form-label fw-bold">
                        Who is Trust?
                      </label>
                      <textarea
                        id="whoIsTrust"
                        className="form-control shadow-none"
                        rows="4"
                        placeholder="Enter information about who Trust is..."
                        value={faqData.whoIsTrust}
                        onChange={(e) => handleInputChange('whoIsTrust', e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="col-md-2 d-flex align-items-end">
                    <button 
                      type="button" 
                      className="btn btn-primary py-3 w-100"
                      onClick={() => handleIndividualCreate('whoIsTrust')}
                      disabled={loading}
                    >
                      <i className="fas fa-plus me-1"></i>
                      {loading ? 'Creating...' : 'Create'}
                    </button>
                  </div>
                </div>

                {/* What we do */}
                <div className="row mb-4">
                  <div className="col-md-8">
                    <div className="form-group">
                      <label htmlFor="whatWeDo" className="form-label fw-bold">
                        What we do?
                      </label>
                      <textarea
                        id="whatWeDo"
                        className="form-control shadow-none"
                        rows="4"
                        placeholder="Describe what your company does..."
                        value={faqData.whatWeDo}
                        onChange={(e) => handleInputChange('whatWeDo', e.target.value)}
                       
                      />
                    </div>
                  </div>
                  <div className="col-md-2 d-flex align-items-end">
                    <button 
                      type="button" 
                      className="btn btn-primary py-3 w-100"
                      onClick={() => handleIndividualCreate('whatWeDo')}

                    >
                      <i className="fas fa-plus me-1"></i>
                      {loading ? 'Creating...' : 'Create'}
                    </button>
                  </div>
                </div>

                {/* Payment methods */}
                <div className="row mb-4">
                  <div className="col-md-8">
                    <div className="form-group">
                      <label htmlFor="paymentMethods" className="form-label fw-bold">
                        What payment methods do you accept?
                      </label>
                      <textarea
                        id="paymentMethods"
                        className="form-control shadow-none"
                        rows="4"
                        placeholder="List accepted payment methods..."
                        value={faqData.paymentMethods}
                        onChange={(e) => handleInputChange('paymentMethods', e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="col-md-2 d-flex align-items-end">
                    <button 
                      type="button" 
                      className="btn btn-primary py-3 w-100"
                      onClick={() => handleIndividualCreate('paymentMethods')}
                      disabled={loading}
                    >
                      <i className="fas fa-plus me-1"></i>
                      {loading ? 'Creating...' : 'Create'}
                    </button>
                  </div>
                </div>

                {/* Modify or cancel order */}
                <div className="row mb-4">
                  <div className="col-md-8">
                    <div className="form-group">
                      <label htmlFor="modifyOrder" className="form-label fw-bold">
                        Can I modify or cancel my order?
                      </label>
                      <textarea
                        id="modifyOrder"
                        className="form-control shadow-none"
                        rows="4"
                        placeholder="Explain order modification and cancellation policy..."
                        value={faqData.modifyOrder}
                        onChange={(e) => handleInputChange('modifyOrder', e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="col-md-2 d-flex align-items-end">
                    <button 
                      type="button" 
                      className="btn btn-primary py-3 w-100"
                      onClick={() => handleIndividualCreate('modifyOrder')}
                      disabled={loading}
                    >
                      <i className="fas fa-plus me-1"></i>
                      {loading ? 'Creating...' : 'Create'}
                    </button>
                  </div>
                </div>

                {/* Track order */}
                <div className="row mb-4">
                  <div className="col-md-8">
                    <div className="form-group">
                      <label htmlFor="trackOrder" className="form-label fw-bold">
                        How do I track my order?
                      </label>
                      <textarea
                        id="trackOrder"
                        className="form-control shadow-none"
                        rows="4"
                        placeholder="Explain how customers can track their orders..."
                        value={faqData.trackOrder}
                        onChange={(e) => handleInputChange('trackOrder', e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="col-md-2 d-flex align-items-end">
                    <button 
                      type="button" 
                      className="btn btn-primary py-3 w-100"
                      onClick={() => handleIndividualCreate('trackOrder')}
                      disabled={loading}
                    >
                      <i className="fas fa-plus me-1"></i>
                      {loading ? 'Creating...' : 'Create'}
                    </button>
                  </div>
                </div>

                {/* Return policy */}
                <div className="row mb-4">
                  <div className="col-md-8">
                    <div className="form-group">
                      <label htmlFor="returnPolicy" className="form-label fw-bold">
                        What is your return policy?
                      </label>
                      <textarea
                        id="returnPolicy"
                        className="form-control shadow-none"
                        rows="4"
                        placeholder="Describe your return policy..."
                        value={faqData.returnPolicy}
                        onChange={(e) => handleInputChange('returnPolicy', e.target.value)}
                      />
                    </div>
                  </div>
                   <div className="col-md-2 d-flex align-items-end">
                    <button 
                      type="button" 
                      className="btn btn-primary py-3 w-100"
                      onClick={() => handleIndividualCreate('returnPolicy')}
                      disabled={loading}
                    >
                      <i className="fas fa-plus me-1"></i>
                      {loading ? 'Creating...' : 'Create'}
                    </button>
                  </div>
                </div>
                
                {/* Reset Button */}
                <div className="row mt-4">
                  <div className="col-md-2 offset-md-8">
                    <button 
                      type="button" 
                      className="btn btn-danger py-3 w-100"
                      onClick={handleReset}
                    >
                      <i className="fas fa-sync-alt me-1"></i>
                      Reset All
                    </button>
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

export default AboutUs;