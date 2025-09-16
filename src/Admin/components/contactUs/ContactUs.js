import React, { useState, useContext, useEffect } from 'react';
import "../../Assets/Css/contactUs.css";
import { Link } from 'react-router-dom';
import { MyContext } from '../../../context/Context';
import axios from "axios";

const ContactUs = () => {
  const { loading, error, contact, getAllContactus, deleteContact } = useContext(MyContext);
  const [selectedContact, setSelectedContact] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [replyMessage, setReplyMessage] = useState('');
  const [isReplying, setIsReplying] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [deleteError, setDeleteError] = useState(null);
  const [apiError, setApiError] = useState(null);

  const URL = process.env.REACT_APP_API_URL;
  const tokenS = localStorage.getItem("admintoken");

  useEffect(() => {
    const loadContacts = async () => {
      try {
        setApiError(null);
        await getAllContactus();
      } catch (err) {
        console.error('Error loading contacts:', err);
        if (err.response?.status === 404) {
          setApiError('No contacts found or endpoint not available');
        } else {
          setApiError(err.message || 'Failed to load contacts');
        }
      }
    };
    loadContacts();
  }, []);

  const handleViewContact = (contactItem) => {
    if (!contactItem || !contactItem.userId) {
      alert('Invalid contact data');
      return;
    }
    setSelectedContact(contactItem); 
    setShowModal(true);
    setReplyMessage('');
    setIsReplying(false);
    setApiError(null);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedContact(null);
    setReplyMessage('');
    setIsReplying(false);
    setApiError(null);
  };

  const handleReplySubmit = async (e) => {
    e.preventDefault();
    if (!replyMessage.trim()) return;

    if (!selectedContact || !selectedContact.userId) {
      alert("Invalid contact selected");
      return;
    }

    setIsReplying(true);
    setApiError(null);

    try {
      await axios.post(
        `${URL}/contact/AdminMassage`,
        { AdminMassage: replyMessage }, 
        {
          params: { userId: selectedContact.userId },
          headers: {
            "Content-Type": "application/json",
            token: tokenS,
          },
        }
      );

      alert("Reply sent successfully!");
      setReplyMessage("");
      setIsReplying(false);
      await getAllContactus();
      handleCloseModal();
    } catch (error) {
      console.error("Error sending reply:", error);
      setApiError(error.response?.data?.message || error.message);
      setIsReplying(false);
    }
  };

  const handleDeleteContact = async (id) => {
    if (!id) {
      alert('Invalid contact ID');
      return;
    }
    if (!window.confirm('Are you sure you want to delete this contact?')) {
      return;
    }
    setDeleteLoading(true);
    setDeleteError(null);
    setApiError(null);

    try {
      await deleteContact(id);
      await getAllContactus();
      if (selectedContact && selectedContact._id === id) {
        handleCloseModal();
      }
    } catch (err) {
      console.error('Delete error:', err);
      if (err.response?.status === 404) {
        setDeleteError('Contact not found. It may have already been deleted.');
        await getAllContactus();
      } else if (err.response?.status === 401) {
        setDeleteError('Unauthorized. Please login again.');
      } else {
        setDeleteError(err.message || 'Failed to delete contact');
      }
    } finally {
      setDeleteLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-vh-100 d-flex justify-content-center align-items-center" style={{ backgroundColor: '#f8f9fa' }}>
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (error || apiError) {
    return (
      <div className="min-vh-100 d-flex justify-content-center align-items-center" style={{ backgroundColor: '#f8f9fa' }}>
        <div className="alert alert-danger text-center" role="alert">
          <h5>Error Loading Contacts</h5>
          <p>{error || apiError}</p>
          <button 
            className="btn btn-primary mt-2"
            onClick={() => {
              setApiError(null);
              getAllContactus();
            }}
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-vh-100" style={{ backgroundColor: '#f8f9fa' }}>
      <div className="container-fluid py-4">
        <h2 className="page-title pb-5" style={{color:"#1D7BA9"}}>Contact Us</h2>
        
        {deleteError && (
          <div className="alert alert-danger mb-3" role="alert">
            {deleteError}
            <button 
              type="button" 
              className="btn-close float-end" 
              onClick={() => setDeleteError(null)}
            ></button>
          </div>
        )}

        {apiError && (
          <div className="alert alert-warning mb-3" role="alert">
            {apiError}
            <button 
              type="button" 
              className="btn-close float-end" 
              onClick={() => setApiError(null)}
            ></button>
          </div>
        )}
        
        <div className="table-container">
          <div className="table-responsive">
            <table className="table table-hover">
              <thead>
                <tr>
                  <th scope="col">S.No</th>
                  <th scope="col">Name</th>
                  <th scope="col">Email</th>
                  <th scope="col">Phone</th>
                  <th scope="col">Message</th>
                  <th scope="col">View</th>
                  <th scope="col">Action</th>
                </tr>
              </thead>
              <tbody>
                {contact && contact.length > 0 ? (
                  contact.map((item, index) => {
                    if (!item || !item._id) return null;
                    return (
                      <tr key={item._id}>
                        <td className="fw-semibold">{index + 1}</td>
                        <td className="fw-semibold">
                          {(item.FirstName && item.LastName) 
                            ? `${item.FirstName} ${item.LastName}` 
                            : item.name || 'N/A'
                          }
                        </td>
                        <td>
                          {item.email ? (
                            <Link to={`mailto:${item.email}`} className="email-link">
                              {item.email}
                            </Link>
                          ) : 'N/A'}
                        </td>
                        <td>
                          {item.Phone ? (
                            <Link to={`tel:${item.Phone}`} className="phone-link">
                              {item.Phone}
                            </Link>
                          ) : 'N/A'}
                        </td>
                        <td className="message-cell" title={item.Message || 'No message'}>
                          {item.Message ? 
                            (item.Message.length > 30 ? 
                              `${item.Message.substring(0, 30)}...` : 
                              item.Message
                            ) : 'N/A'
                          }
                        </td>
                        <td>
                          <button 
                            className="btn btn-sm txt-color text-white" 
                            style={{backgroundColor:"#1D7BA9"}}
                            onClick={() => handleViewContact(item)}
                          >
                            View
                          </button>
                        </td>
                        <td>  
                          <button 
                            className="btn btn-link p-0" 
                            onClick={() => handleDeleteContact(item._id)}
                            disabled={deleteLoading}
                            title="Delete contact"
                          >
                            {deleteLoading ? (
                              <span className="spinner-border spinner-border-sm text-danger" role="status"></span>
                            ) : (
                              <i className="fas fa-trash fs-5 text-danger"></i>
                            )}
                          </button>
                        </td>
                      </tr>
                    );
                  })
                ) : (
                  <tr>
                    <td colSpan="7" className="text-center py-4">
                      No contact messages found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {showModal && selectedContact && (
        <div className="modal fade show" style={{ display: 'block', backgroundColor: 'rgba(0,0,0,0.5)' }} tabIndex="-1">
          <div className="modal-dialog modal-lg">
            <div className="modal-content">
              <div className="modal-header" style={{ backgroundColor: '#1D7BA9', color: 'white' }}>
                <h5 className="modal-title">Contact Details</h5>
                <button 
                  type="button" 
                  className="btn-close btn-close-white" 
                  onClick={handleCloseModal}
                ></button>
              </div>
              <div className="modal-body">
                {apiError && (
                  <div className="alert alert-danger mb-3">
                    {apiError}
                  </div>
                )}

                <div className="row mb-3">
                  <div className="col-md-6">
                    <strong>Name:</strong>
                    <p>{(selectedContact.FirstName && selectedContact.LastName) 
                      ? `${selectedContact.FirstName} ${selectedContact.LastName}` 
                      : selectedContact.name || 'N/A'}</p>
                  </div>
                  <div className="col-md-6">
                    <strong>Email:</strong>
                    <p>{selectedContact.email ? (
                      <Link to={`mailto:${selectedContact.email}`}>{selectedContact.email}</Link>
                    ) : 'N/A'}</p>
                  </div>
                </div>

                <div className="row mb-3">
                  <div className="col-md-6">
                    <strong>Phone:</strong>
                    <p>{selectedContact.Phone ? (
                      <Link to={`tel:${selectedContact.Phone}`}>{selectedContact.Phone}</Link>
                    ) : 'N/A'}</p>
                  </div>
                  <div className="col-md-6">
                    <strong>Date:</strong>
                    <p>{selectedContact.createdAt ? 
                      new Date(selectedContact.createdAt).toLocaleDateString('en-US', {
                        year: 'numeric', month: 'long', day: 'numeric',
                        hour: '2-digit', minute: '2-digit'
                      }) : 'N/A'}</p>
                  </div>
                </div>

                <div className="mb-4">
                  <strong>Message:</strong>
                  <div className="border rounded p-3 mt-2" style={{ backgroundColor: '#f8f9fa' }}>
                    {selectedContact.Message || 'No Message provided'}
                  </div>
                </div>

                <hr />

                <h6 style={{ color: '#1D7BA9' }}>Reply to User</h6>
                <form onSubmit={handleReplySubmit}>
                  <div className="mb-3">
                    <textarea
                      className="form-control"
                      rows="4"
                      placeholder="Type your reply here..."
                      value={replyMessage}
                      onChange={(e) => setReplyMessage(e.target.value)}
                      required
                    ></textarea>
                  </div>
                  <button 
                    type="submit" 
                    className="btn text-white me-2"
                    style={{ backgroundColor: '#1D7BA9' }}
                    disabled={isReplying || !replyMessage.trim()}
                  >
                    {isReplying ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2"></span>
                        Sending...
                      </>
                    ) : (
                      'Send Reply'
                    )}
                  </button>
                  <button 
                    type="button" 
                    className="btn btn-secondary"
                    onClick={() => {
                      setReplyMessage('');
                      setIsReplying(false);
                      setApiError(null);
                    }}
                    disabled={isReplying}
                  >
                    Clear
                  </button>
                </form>
              </div>
              <div className="modal-footer">
                <button 
                  type="button" 
                  className="btn btn-secondary" 
                  onClick={handleCloseModal}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ContactUs;
