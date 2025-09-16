import React, { useContext, useEffect, useState } from 'react';
import { MyContext } from '../../../context/Context';
import "../../Assets/Css/HomeServices.css";

function HomeServices() {
  const { homeServices, loading, error, updateServiceStatus, fetchHomeServices } = useContext(MyContext);
  
  // Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(null);

  // Rejection modal state
  const [rejectModalOpen, setRejectModalOpen] = useState(false);
  const [rejectionReason, setRejectionReason] = useState('');
  const [serviceToReject, setServiceToReject] = useState(null);

  useEffect(() => {
    fetchHomeServices();
  }, []);

  const handleApprove = (id) => {
    updateServiceStatus(id, '1'); // Changed to string
  };

  const handleReject = (service) => {
    setServiceToReject(service);
    setRejectModalOpen(true);
  };

  const handleConfirmReject = () => {
    if (!rejectionReason.trim()) {
      alert('Please provide a rejection reason');
      return;
    }

    // You can modify this to include the rejection reason in the API call
    updateServiceStatus(serviceToReject._id, '2', rejectionReason);
    
    // Close modal and reset state
    setRejectModalOpen(false);
    setServiceToReject(null);
    setRejectionReason('');
  };

  const handleCloseRejectModal = () => {
    setRejectModalOpen(false);
    setServiceToReject(null);
    setRejectionReason('');
  };

  // Modal handlers
  const handleViewService = (service) => {
    setSelectedService(service);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setSelectedService(null);
  };

  // Get status badge using Bootstrap classes
  const getStatusBadge = (status) => {
    switch(status) {
      case '0': 
        return <span className="badge bg-warning text-dark">Pending</span>;
      case '1': 
        return <span className="badge bg-success">Approved</span>;
      case '2': 
        return <span className="badge bg-danger">Rejected</span>;
      default: 
        return <span className="badge bg-secondary">Unknown</span>;
    }
  };

  return (
    <>
      <div className="container-fluid py-4">
        <div className='text-center mb-5 fw-bold'>
          <h2 className='homeS' style={{color:"#1D7BA9"}}>Home Services</h2>
        </div>

        {loading && <div className="text-center">Loading...</div>}
        {error && <div className="alert alert-danger">Error: {error}</div>}

        <div className="row">
          <div className="col-12 col-md-12">
            <div className="home-services-table-wrapper" style={{ maxHeight: "70vh", overflowY: "auto", border: "1px solid #dee2e6" }}>
              <table className="home-services-table" style={{ position: "relative" }}>
                <thead className="home-services-thead " style={{ position: "sticky", top: "0", zIndex: "10" }}>
                  <tr>
                    <th className="home-services-th" style={{ position: "sticky", top: "0", zIndex: "11" }}>S.No</th>
                    <th className="home-services-th" style={{ position: "sticky", top: "0", zIndex: "11" }}>Name</th>
                    <th className="home-services-th" style={{ position: "sticky", top: "0", zIndex: "11" }}>Email</th>
                    <th className="home-services-th" style={{ position: "sticky", top: "0", zIndex: "11" }}>Phone</th>
                    <th className="home-services-th" style={{ position: "sticky", top: "0", zIndex: "11" }}>Address</th>
                    <th className="home-services-th" style={{ position: "sticky", top: "0", zIndex: "11" }}>Preferred Date</th>
                    <th className="home-services-th" style={{ position: "sticky", top: "0", zIndex: "11" }}>Description</th>
                    <th className="home-services-th" style={{ position: "sticky", top: "0", zIndex: "11" }}>Property Size</th>
                    <th className="home-services-th" style={{ position: "sticky", top: "0", zIndex: "11" }}>Additional Options</th>
                    <th className="home-services-th" style={{ position: "sticky", top: "0", zIndex: "11" }}>Service Frequency</th>
                    <th className="home-services-th" style={{ position: "sticky", top: "0", zIndex: "11" }}>Estimated Total</th>
                    <th className="home-services-th" style={{ position: "sticky", top: "0", zIndex: "11" }}>View</th>
                    <th className="home-services-th" style={{ position: "sticky", top: "0", zIndex: "11", paddingRight: "4px" }}>Status</th>
                    <th className="home-services-th text-center" style={{ position: "sticky", top: "0", zIndex: "11", paddingLeft: "4px" }}>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {homeServices.length > 0 ? (
                    homeServices.map((service, index) => (
                      <tr key={service._id}>
                        <td className="home-services-td">{index + 1}</td>
                        <td className="home-services-td">{service.name}</td>
                        <td className="home-services-td">{service.email}</td>
                        <td className="home-services-td">{service.Phone}</td>
                        <td className="home-services-td">{service.Address}</td>
                        <td className="home-services-td">{service.date}</td>
                        <td className="home-services-td">{service.Description}</td>
                        <td className="home-services-td">{service.PropertySize} sq ft</td>
                        <td className="home-services-td">
                          {service.AdditionalOptions?.join(', ') || 'None'}
                        </td>
                        <td className="home-services-td">{service.ServiceFrequency}</td>
                        <td className="home-services-td">${service.EstimatedTotal}</td>
                        <td className="home-services-td">
                          <button
                            className="btn btn-sm"
                            onClick={() => handleViewService(service)}
                            style={{ fontSize: '12px', padding: '4px 8px',backgroundColor: "#1D7BA9",color:"white"  }}
                          >
                            View
                          </button>
                        </td>
                        <td className="home-services-td" style={{ paddingRight: "4px" }}>
                          {getStatusBadge(service.serviceStatus)}
                        </td>
                        <td className="home-services-td" style={{ paddingLeft: "4px" }}>
                          <div className="home-services-action-buttons ">
                            <button
                              className="home-services-btn home-services-btn-approve"
                              onClick={() => handleApprove(service._id)}
                              disabled={service.serviceStatus === '1'}
                            >
                              Approve
                            </button>
                            <button
                              className="home-services-btn home-services-btn-reject"
                              onClick={() => handleReject(service)}
                              disabled={service.serviceStatus === '2'}
                            >
                              Reject
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    !loading && (
                      <tr>
                        <td colSpan="14" className="home-services-td text-center">
                          No services available
                        </td>
                      </tr>
                    )
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* View Service Modal */}
      {modalOpen && selectedService && (
        <div
          className="modal-backdrop"
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0,0,0,0.5)",
            zIndex: 1040,
            display: "flex",
            justifyContent: "center",
            alignItems: "flex-start",
            paddingTop: "2rem",
            paddingBottom: "2rem",
            overflowY: "auto",
          }}
        >
          <div
            className="card shadow-lg"
            style={{
              width: "85%",
              maxWidth: "800px",
              borderRadius: "10px",
              overflow: "hidden",
              maxHeight: "90vh",
              margin: "auto",
            }}
          >
            <div
              className="card-header text-white p-3"
              style={{ backgroundColor: "#1D7BA9" }}
            >
              <h5 className="card-title text-white mb-0">
                Service Request Details
              </h5>
              <button
                type="button"
                className="btn-close btn-close-white position-absolute top-0 end-0 mt-2 me-2"
                onClick={handleCloseModal}
              ></button>
            </div>
            <div className="card-body p-4" style={{ maxHeight: "60vh", overflowY: "auto" }}>
              <div className="table-responsive">
                <table className="table table-bordered mb-4">
                  <tbody>
                    <tr>
                      <th className="home-services-th bg-light">Full Name</th>
                      <td className="home-services-td">
                        {selectedService.name}
                      </td>
                    </tr>
                    <tr>
                      <th className="home-services-th bg-light">Email</th>
                      <td className="home-services-td">
                        {selectedService.email}
                      </td>
                    </tr>
                    <tr>
                      <th className="home-services-th bg-light">Phone</th>
                      <td className="home-services-td">
                        {selectedService.Phone}
                      </td>
                    </tr>
                    <tr>
                      <th className="home-services-th bg-light">Address</th>
                      <td className="home-services-td">
                        {selectedService.Address}
                      </td>
                    </tr>
                    <tr>
                      <th className="home-services-th bg-light">Preferred Date</th>
                      <td className="home-services-td">
                        {selectedService.date}
                      </td>
                    </tr>
                    <tr>
                      <th className="home-services-th bg-light">Description</th>
                      <td className="home-services-td">
                        {selectedService.Description || "No description provided"}
                      </td>
                    </tr>
                    <tr>
                      <th className="home-services-th bg-light">Property Size</th>
                      <td className="home-services-td">
                        {selectedService.PropertySize} sq ft
                      </td>
                    </tr>
                    <tr>
                      <th className="home-services-th bg-light">Additional Options</th>
                      <td className="home-services-td">
                        {selectedService.AdditionalOptions?.join(', ') || 'None'}
                      </td>
                    </tr>
                    <tr>
                      <th className="home-services-th bg-light">Service Frequency</th>
                      <td className="home-services-td">
                        {selectedService.ServiceFrequency}
                      </td>
                    </tr>
                    <tr>
                      <th className="home-services-th bg-light">Estimated Total</th>
                      <td className="home-services-td">
                        ${selectedService.EstimatedTotal}
                      </td>
                    </tr>
                    <tr>
                      <th className="home-services-th bg-light" >Status</th>
                      <td className="home-services-td" >
                        {getStatusBadge(selectedService.serviceStatus)}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Rejection Modal */}
      {rejectModalOpen && serviceToReject && (
        <div
          className="modal-backdrop"
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0,0,0,0.5)",
            zIndex: 1050,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            padding: "1rem",
          }}
        >
          <div
            className="card shadow-lg"
            style={{
              width: "100%",
              maxWidth: "500px",
              borderRadius: "10px",
              overflow: "hidden",
            }}
          >
            <div
              className="card-header text-white p-3"
              style={{ backgroundColor: "#dc3545" }}
            >
              <h5 className="card-title text-white mb-0">
                Reject Service Request
              </h5>
              <button
                type="button"
                className="btn-close btn-close-white position-absolute top-0 end-0 mt-2 me-2"
                onClick={handleCloseRejectModal}
              ></button>
            </div>
            
            <div className="card-body p-4">
              {/* Service Info Summary */}
              <div className="mb-3">
                <p className="mb-1"><strong>Client:</strong> {serviceToReject.name}</p>
                <p className="mb-0"><strong>Service Total:</strong> ${serviceToReject.EstimatedTotal}</p>
              </div>

              {/* Rejection Reason Input */}
              <div className="mb-3">
                <label className="form-label fw-bold">
                  Rejection Reason:
                </label>
                <textarea
                  className="form-control"
                  rows="4"
                  value={rejectionReason}
                  onChange={(e) => setRejectionReason(e.target.value)}
                  placeholder="Please provide a reason for rejecting this service request..."
                  style={{ borderRadius: "5px", border: "1px solid #ced4da" }}
                ></textarea>
              </div>
            </div>

            <div className="card-footer bg-light p-3 d-flex justify-content-end">
              <button
                type="button"
                className="btn btn-outline-secondary me-2"
                onClick={handleCloseRejectModal}
                style={{ minWidth: "80px" }}
              >
                Cancel
              </button>
              <button
                type="button"
                className="btn btn-danger"
                onClick={handleConfirmReject}
                disabled={!rejectionReason.trim()}
                style={{ minWidth: "80px" }}
              >
                Reject
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}

export default HomeServices;