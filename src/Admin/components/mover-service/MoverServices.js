import { useEffect, useContext, useState } from "react";
import "../../Assets/Css/HomeServices.css";
import { MyContext } from "../../../context/Context";

function MoverServices() {
  const { loading, error, moverServices, getMoverServices, updateMoverStatus } =
    useContext(MyContext);

  const [localLoading, setLocalLoading] = useState(false);
  
  // Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [additionalMessage, setAdditionalMessage] = useState('');

  // Fetch mover services when component mounts
  useEffect(() => {
    getMoverServices();
  }, []);

  const handleApprove = async (serviceId) => {
    setLocalLoading(true);
    try {
      const result = await updateMoverStatus(serviceId, "1"); // Status '1' for approved
      if (result.success) {
        await getMoverServices(); // Refresh the list
      }
    } finally {
      setLocalLoading(false);
    }
  };

  const handleReject = async (serviceId) => {
    setLocalLoading(true);
    try {
      const result = await updateMoverStatus(serviceId, "2"); // Status '2' for rejected
      if (result.success) {
        await getMoverServices(); // Refresh the list
      }
    } finally {
      setLocalLoading(false);
    }
  };

  // Modal handlers
  const handleViewService = (service) => {
    setSelectedService(service);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setSelectedService(null);
    setAdditionalMessage('');
  };

  const handleSend = () => {
    // Handle sending the reply message
    console.log('Sending reply:', additionalMessage);
    // Add your send logic here (API call, etc.)
    handleCloseModal();
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "0":
        return <span className="badge bg-warning text-dark">Pending</span>;
      case "1":
        return <span className="badge bg-success">Approved</span>;
      case "2":
        return <span className="badge bg-danger">Rejected</span>;
      default:
        return <span className="badge bg-secondary">Unknown</span>;
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="container-fluid py-4">
        <div className="text-center mb-5 fw-bold">
          <h2 className="homeS" style={{ color: "#1D7BA9" }}>
            Mover Services
          </h2>
        </div>
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-2">Loading mover services...</p>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="container-fluid py-4">
        <div className="text-center mb-5 fw-bold">
          <h2 className="homeS" style={{ color: "#1D7BA9" }}>
            Mover Services
          </h2>
        </div>
        <div className="alert alert-danger text-center" role="alert">
          <h4 className="alert-heading">Error!</h4>
          <p>{error}</p>
          <button
            className="btn btn-outline-danger"
            onClick={() => {
              getMoverServices();
            }}
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="container-fluid py-4">
        <div className="text-center mb-5 fw-bold">
          <h2 className="homeS" style={{ color: "#1D7BA9" }}>
            Mover Services
          </h2>
        </div>
        <div className="row">
          <div className="col-12 col-md-12">
            <div 
              className="home-services-table-wrapper" 
              style={{ maxHeight: "70vh", overflowY: "auto", border: "1px solid #dee2e6" }}
            >
              <table className="home-services-table" style={{ position: "relative" }}>
                <thead className="home-services-thead" style={{ position: "sticky", top: "0", zIndex: "10" }}>
                  <tr>
                    <th scope="col" className="home-services-th" style={{ position: "sticky", top: "0", zIndex: "11" }}>
                      S.No
                    </th>
                    <th scope="col" className="home-services-th" style={{ position: "sticky", top: "0", zIndex: "11" }}>
                      Name
                    </th>
                    <th scope="col" className="home-services-th" style={{ position: "sticky", top: "0", zIndex: "11" }}>
                      Email
                    </th>
                    <th scope="col" className="home-services-th" style={{ position: "sticky", top: "0", zIndex: "11" }}>
                      Phone No
                    </th>
                    <th scope="col" className="home-services-th" style={{ position: "sticky", top: "0", zIndex: "11" }}>
                      Address
                    </th>
                    <th scope="col" className="home-services-th" style={{ position: "sticky", top: "0", zIndex: "11" }}>
                      Moving From
                    </th>
                    <th scope="col" className="home-services-th" style={{ position: "sticky", top: "0", zIndex: "11" }}>
                      Moving To
                    </th>
                    <th scope="col" className="home-services-th" style={{ position: "sticky", top: "0", zIndex: "11" }}>
                      Moving Date
                    </th>
                    <th scope="col" className="home-services-th" style={{ position: "sticky", top: "0", zIndex: "11" }}>
                      Property Size
                    </th>
                    <th scope="col" className="home-services-th" style={{ position: "sticky", top: "0", zIndex: "11" }}>
                      View
                    </th>
                    <th scope="col" className="home-services-th" style={{ position: "sticky", top: "0", zIndex: "11" }}>
                      Status
                    </th>
                    <th scope="col" className="home-services-th text-center" style={{ position: "sticky", top: "0", zIndex: "11" }}>
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {moverServices && moverServices.length > 0 ? (
                    moverServices.map((service, index) => (
                      <tr key={service._id || index}>
                        <td className="home-services-td">{index + 1}</td>
                        <td className="home-services-td">
                          {service.fullName || "N/A"}
                        </td>
                        <td className="home-services-td">
                          {service.email || "N/A"}
                        </td>
                        <td className="home-services-td">
                          {service.phone || "N/A"}
                        </td>
                        <td className="home-services-td">
                          {service.address || "N/A"}
                        </td>
                        <td className="home-services-td">
                          {service.cityFromId?.fromCity || "N/A"}
                        </td>
                        <td className="home-services-td">
                          {service.cityToId?.toCity || "N/A"}
                        </td>
                        <td className="home-services-td">
                          {service.dateField
                            ? new Date(service.dateField).toLocaleDateString()
                            : "N/A"}
                        </td>
                        <td className="home-services-td">
                          {service.propertySizeId?.propertySize || "N/A"}
                        </td>
                        <td className="home-services-td">
                          <button
                            className="btn btn-sm"
                            onClick={() => handleViewService(service)}
                            style={{ fontSize: '12px', padding: '4px 8px', backgroundColor: "#1D7BA9", color: "white" }}
                          >
                            View
                          </button>
                        </td>
                        <td className="home-services-td">
                          {getStatusBadge(service.moverStatus)}
                        </td>
                        <td className="home-services-td">
                          <div className="home-services-action-buttons d-flex justify-content-center ">
                            <button
                              className="home-services-btn home-services-btn-approve  d-flex flex-column justify-content-center"
                              onClick={() => handleApprove(service._id)}
                              disabled={
                                localLoading || service.moverStatus === "1"
                              }
                            >
                              {localLoading ? "Processing..." : "Approve"}
                            </button>
                            <button
                              className="home-services-btn home-services-btn-reject"
                              onClick={() => handleReject(service._id)}
                              disabled={
                                localLoading || service.moverStatus === "2"
                              }
                            >
                              {localLoading ? "Processing..." : "Reject"}
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="12" className="text-center py-4">
                        <div className="text-muted">
                          <h5>No mover services found</h5>
                          <p>
                            There are currently no mover service requests to
                            display.
                          </p>
                          <button
                            className="btn btn-primary"
                            onClick={getMoverServices}
                          >
                            Refresh
                          </button>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {/* Modal */}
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
                Mover Service Request Details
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
                        {selectedService.fullName || "N/A"}
                      </td>
                    </tr>
                    <tr>
                      <th className="home-services-th bg-light">Email</th>
                      <td className="home-services-td">
                        {selectedService.email || "N/A"}
                      </td>
                    </tr>
                    <tr>
                      <th className="home-services-th bg-light">Phone</th>
                      <td className="home-services-td">
                        {selectedService.phone || "N/A"}
                      </td>
                    </tr>
                    <tr>
                      <th className="home-services-th bg-light">Address</th>
                      <td className="home-services-td">
                        {selectedService.address || "N/A"}
                      </td>
                    </tr>
                    <tr>
                      <th className="home-services-th bg-light">Moving From</th>
                      <td className="home-services-td">
                        {selectedService.cityFromId?.fromCity || "N/A"}
                      </td>
                    </tr>
                    <tr>
                      <th className="home-services-th bg-light">Moving To</th>
                      <td className="home-services-td">
                        {selectedService.cityToId?.toCity || "N/A"}
                      </td>
                    </tr>
                    <tr>
                      <th className="home-services-th bg-light">Moving Date</th>
                      <td className="home-services-td">
                        {selectedService.dateField
                          ? new Date(selectedService.dateField).toLocaleDateString()
                          : "N/A"}
                      </td>
                    </tr>
                    <tr>
                      <th className="home-services-th bg-light">Property Size</th>
                      <td className="home-services-td">
                        {selectedService.propertySizeId?.propertySize || "N/A"}
                      </td>
                    </tr>
                    <tr>
                      <th className="home-services-th bg-light">Status</th>
                      <td className="home-services-td">
                        {getStatusBadge(selectedService.moverStatus)}
                      </td>
                    </tr>
                    {/* Add any additional fields specific to mover services */}
                    {selectedService.additionalInfo && (
                      <tr>
                        <th className="home-services-th bg-light">Additional Info</th>
                        <td className="home-services-td">
                          {selectedService.additionalInfo}
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              {/* <div className="mb-3">
                <label
                  htmlFor="additionalMessage"
                  className="form-label fw-bold"
                >
                  Reply to client
                </label>
                <textarea
                  className="form-control"
                  id="additionalMessage"
                  rows="4"
                  value={additionalMessage}
                  onChange={(e) => setAdditionalMessage(e.target.value)}
                  placeholder="Type your response here..."
                  style={{ borderRadius: "5px", border: "1px solid #ced4da" }}
                ></textarea>
              </div> */}
            </div>
            <div className="card-footer bg-light p-3 d-flex justify-content-end">
              <button
                type="button"
                className="btn btn-outline-secondary me-2"
                onClick={handleCloseModal}
                style={{ minWidth: "80px" }}
              >
                Close
              </button>
              {/* <button
                type="button"
                className="btn btn-primary"
                onClick={handleSend}
                style={{ minWidth: "80px" }}
              >
                Send
              </button> */}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default MoverServices;