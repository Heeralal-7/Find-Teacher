import React, { useState, useEffect, useContext } from "react";
import { MyContext } from "../../../context/Context";
import "../../Assets/Css/HomeServices.css";

function LegalServices() {
  const {
    fetchLegalServices,
    updateLegalServiceStatus,
    legalServices,
    loading,
    error,
  } = useContext(MyContext);

  const [modalOpen, setModalOpen] = useState(false);
  const [additionalMessage, setAdditionalMessage] = useState("");
  const [selectedService, setSelectedService] = useState(null);
  const [actionLoadingId, setActionLoadingId] = useState(null);

  useEffect(() => {
    fetchLegalServices();
  }, [fetchLegalServices]);

  const handleViewClick = (service) => {
    setSelectedService(service);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setAdditionalMessage("");
    setSelectedService(null);
  };

  const handleSend = () => {
    console.log("Additional Message:", additionalMessage);
    // Add your send logic here
    handleCloseModal();
  };

  const handleStatusUpdate = async (id, status) => {
    setActionLoadingId(id);
    try {
      await updateLegalServiceStatus(id, status);
    } catch (err) {
      console.error("Error updating status:", err);
    } finally {
      setActionLoadingId(null);
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case "1":
        return <span className="badge bg-success">Approved</span>;
      case "2":
        return <span className="badge bg-danger">Rejected</span>;
      default:
        return <span className="badge bg-warning text-dark">Pending</span>;
    }
  };

  if (loading && legalServices.length === 0) {
    return (
      <div className="container-fluid py-4">
        <div className="text-center mb-5 fw-bold">
          <h2 className="homeS" style={{ color: "#1D7BA9" }}>
            Legal Services
          </h2>
        </div>
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-2">Loading legal services...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container-fluid py-4">
        <div className="text-center mb-5 fw-bold">
          <h2 className="homeS" style={{ color: "#1D7BA9" }}>
            Legal Services
          </h2>
        </div>
        <div className="alert alert-danger text-center" role="alert">
          <h4 className="alert-heading">Error!</h4>
          <p>{error}</p>
          <button
            className="btn btn-outline-danger"
            onClick={fetchLegalServices}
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
            Legal Services
          </h2>
        </div>

        <div className="row">
          <div className="col-12 col-md-12">
            <div className="home-services-table-wrapper thin-scrollbar">
              <table className="home-services-table table table-striped table-hover">
                <thead className="home-services-thead">
                  <tr>
                    <th scope="col" className="home-services-th">
                      S.No
                    </th>
                    <th scope="col" className="home-services-th">
                      Full Name
                    </th>
                    <th scope="col" className="home-services-th">
                      Email
                    </th>
                    <th scope="col" className="home-services-th">
                      Phone
                    </th>
                    <th scope="col" className="home-services-th">
                      Service
                    </th>
                    <th scope="col" className="home-services-th">
                      Status
                    </th>
                    <th scope="col" className="home-services-th">
                      View
                    </th>
                    <th scope="col" className="home-services-th text-center">
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {legalServices.length > 0 ? (
                    legalServices.map((service, index) => (
                      <tr key={service._id}>
                        <td className="home-services-td">{index + 1}</td>
                        <td className="home-services-td">{service.fullName}</td>
                        <td className="home-services-td">{service.email}</td>
                        <td className="home-services-td">{service.phone}</td>
                        <td className="home-services-td">
                          {service.serviceId?.service || "N/A"}
                        </td>
                        <td className="home-services-td">
                          {getStatusBadge(service.status)}
                        </td>
                        <td className="home-services-td">
                          <button
                            style={{ backgroundColor: "#1D7BA9",color:"white" }}
                            className="home-services-btn home-services-btn-view"
                            onClick={() => handleViewClick(service)}
                          >
                            View
                          </button>
                        </td>
                        <td className="home-services-td text-center">
                          <div className="home-services-action-buttons">
                            <button
                              className="home-services-btn home-services-btn-approve"
                              onClick={() =>
                                handleStatusUpdate(service._id, "1")
                              }
                              disabled={
                                service.status === "1" ||
                                actionLoadingId === service._id
                              }
                            >
                              {actionLoadingId === service._id ? (
                                <span
                                  className="spinner-border spinner-border-sm"
                                  role="status"
                                  aria-hidden="true"
                                ></span>
                              ) : (
                                "Approve"
                              )}
                            </button>
                            <button
                              className="home-services-btn home-services-btn-reject"
                              onClick={() =>
                                handleStatusUpdate(service._id, "2")
                              }
                              disabled={
                                service.status === "2" ||
                                actionLoadingId === service._id
                              }
                            >
                              {actionLoadingId === service._id ? (
                                <span
                                  className="spinner-border spinner-border-sm"
                                  role="status"
                                  aria-hidden="true"
                                ></span>
                              ) : (
                                "Reject"
                              )}
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="8" className="text-center py-4">
                        <div className="text-muted">
                          <h5>No legal services found</h5>
                          <p>
                            There are currently no legal service requests to
                            display.
                          </p>
                          <button
                            className="btn btn-primary"
                            onClick={fetchLegalServices}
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
            alignItems: "center",
          }}
        >
          <div
            className="card shadow-lg"
            style={{
              width: "85%",
              maxWidth: "800px",
              borderRadius: "10px",
              overflow: "hidden",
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
            <div className="card-body p-4">
              <div className="table-responsive">
                <table className="table table-bordered mb-4">
                  <tbody>
                    <tr>
                      <th className="home-services-th bg-light">Full Name</th>
                      <td className="home-services-td">
                        {selectedService.fullName}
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
                        {selectedService.phone}
                      </td>
                    </tr>
                    <tr>
                      <th className="home-services-th bg-light">Service</th>
                      <td className="home-services-td">
                        {selectedService.serviceId?.service || "N/A"}
                      </td>
                    </tr>
                    <tr>
                      <th className="home-services-th bg-light">Status</th>
                      <td className="home-services-td">
                        {getStatusBadge(selectedService.status)}
                      </td>
                    </tr>
                    <tr>
                      <th className="home-services-th bg-light">Message</th>
                      <td className="home-services-td">
                        {selectedService.message || "No message provided"}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="mb-3">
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
              </div>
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
              <button
                type="button"
                className="btn btn-primary"
                onClick={handleSend}
                style={{ minWidth: "80px" }}
              >
                Send
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default LegalServices;
