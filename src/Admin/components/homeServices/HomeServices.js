import React, { useState, useEffect } from 'react';
// Keeping lucide-react as you did not ask to remove these imports
import { Calendar, Clock, DollarSign, User, CheckCircle, XCircle, AlertCircle } from 'lucide-react';


function HomeServices() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState('all');

  useEffect(() => {
    // Simulating API call with your data
    const mockData = {
      success: true,
      data: [
        {
          _id: "68da7ba0801420827e9f8327",
          teacherId: { _id: "68da7d875cff9a879c89b17b", fullName: "Mr John Doe", email: "je@qqqe1111xample.com" },
          studentId: { _id: "68d391532e0473fa4c4035c7", fullName: "Mr John Doe", email: "jhn1111e@qqqexample.com" },
          startTime: "2025-09-30T10:00:00.000Z",
          endTime: "2025-09-30T10:50:00.000Z",
          durationMinutes: 50,
          status: "completed",
          pricePaid: 150,
          currency: "USD",
          meta: { notes: "Booking 4 - completed" }
        },
        {
          _id: "68da7ba0801420827e9f8326",
          teacherId: { _id: "68d11c44787612039a4b0ad6", fullName: "12 Nitish Bhardwaj", email: "bnitish300@gmail.com" },
          studentId: { _id: "68da7d875cff9a879c89b17b", fullName: "Mr John Doe", email: "je@qqqe1111xample.com" },
          startTime: "2025-09-30T09:00:00.000Z",
          endTime: "2025-09-30T09:50:00.000Z",
          durationMinutes: 50,
          status: "rejected",
          pricePaid: 0,
          currency: "USD",
          cancelReason: "Teacher unavailable",
          meta: { notes: "Booking 3 - rejected" }
        },
        {
          _id: "68da7ba0801420827e9f8325",
          teacherId: { _id: "68ce55f0422580e531f3fe6c", fullName: "Mr. John Doe", email: "jo11hn.do1e@example.com" },
          studentId: { _id: "68da7d875cff9a879c89b17b", fullName: "Mr John Doe", email: "je@qqqe1111xample.com" },
          startTime: "2025-09-29T08:00:00.000Z",
          endTime: "2025-09-29T08:50:00.000Z",
          durationMinutes: 50,
          status: "accepted",
          pricePaid: 120,
          currency: "USD",
          meta: { notes: "Booking 2 - accepted" }
        },
        {
          _id: "68da7ba0801420827e9f8324",
          teacherId: { _id: "68d11c44787612039a4b0ad6", fullName: "12 Nitish Bhardwaj", email: "bnitish300@gmail.com" },
          studentId: { _id: "68da7d875cff9a879c89b17b", fullName: "Mr John Doe", email: "je@qqqe1111xample.com" },
          startTime: "2025-09-29T06:35:00.000Z",
          endTime: "2025-09-29T07:25:00.000Z",
          durationMinutes: 50,
          status: "pending",
          pricePaid: 100,
          currency: "USD",
          meta: { notes: "Booking 1 - pending" }
        }
      ]
    };

    setTimeout(() => {
      setBookings(mockData.data);
      setLoading(false);
    }, 500);
  }, []);

  // Updated to use Bootstrap contextual classes
  const getStatusClasses = (status) => {
    switch (status) {
      case 'completed':
        // Success subtle background, success text, border-success
        return { banner: 'bg-success-subtle text-success border-success', icon: 'text-success' };
      case 'accepted':
        // Info subtle background, info text, border-info
        return { banner: 'bg-info-subtle text-info border-info', icon: 'text-info' };
      case 'pending':
        // Warning subtle background, warning text, border-warning
        return { banner: 'bg-warning-subtle text-warning border-warning', icon: 'text-warning' };
      case 'rejected':
        // Danger subtle background, danger text, border-danger
        return { banner: 'bg-danger-subtle text-danger border-danger', icon: 'text-danger' };
      default:
        // Light background, secondary text, border-secondary
        return { banner: 'bg-light text-secondary border-secondary', icon: 'text-secondary' };
    }
  };

  const getStatusIcon = (status) => {
    const classes = getStatusClasses(status);
    switch (status) {
      case 'completed':
        return <CheckCircle className={`w-4 h-4 ${classes.icon}`} />;
      case 'accepted':
        return <CheckCircle className={`w-4 h-4 ${classes.icon}`} />;
      case 'pending':
        return <AlertCircle className={`w-4 h-4 ${classes.icon}`} />;
      case 'rejected':
        return <XCircle className={`w-4 h-4 ${classes.icon}`} />;
      default:
        return null;
    }
  };

  const formatDateTime = (dateString) => {
    const date = new Date(dateString);
    return {
      date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      time: date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
    };
  };

  const filteredBookings = filterStatus === 'all' 
    ? bookings 
    : bookings.filter(b => b.status === filterStatus);

  if (loading) {
    // Using Bootstrap's built-in spinner and approximating the gradient with inline style
    return (
      <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #f5e6ff 0%, #e9d5ff 100%)' }} className="d-flex align-items-center justify-content-center p-3">
        <div className="spinner-border text-primary" role="status" style={{ width: '3rem', height: '3rem' }}>
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  const getButtonClasses = (status) => {
    return filterStatus === status
      ? 'btn btn-primary shadow-sm'
      : 'btn btn-light text-secondary hover-opacity-75'; // Using Bootstrap's text-secondary and a simple inline opacity for hover for simplicity
  };

  return (
    // Approximating the gradient from your original CSS with inline style
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #f5e6ff 0%, #e9d5ff 100%)' }} className="py-8 px-3">
      <div className="container">
        {/* Header */}
        <div className="mb-5 pt-5 mt-3">
          <h1 className="text-4xl fw-bold text-gray-800 mb-2">Booking Management</h1>
          <p className="text-secondary">Manage and track all your bookings in one place</p>
        </div>

        {/* Filter Tabs (Using Bootstrap Buttons) */}
        <div className="bg-white rounded-lg shadow-sm p-3 mb-5 d-flex flex-wrap gap-2">
          {['all', 'pending', 'accepted', 'completed', 'rejected'].map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`btn ${getButtonClasses(status)} me-2 mb-2`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
              {/* Count calculation using Bootstrap text utilities for alignment */}
              <span className={`badge ms-2 ${filterStatus === status ? 'bg-white text-primary' : 'bg-primary text-white'}`}>
                {status === 'all' && bookings.length}
                {status !== 'all' && bookings.filter(b => b.status === status).length}
              </span>
            </button>
          ))}
        </div>

        {/* Bookings Grid (Using Bootstrap Grid: row-cols-1 row-cols-lg-2 g-4) */}
        <div className="row row-cols-1 row-cols-lg-2 g-4">
          {filteredBookings.map((booking) => {
            const startDateTime = formatDateTime(booking.startTime);
            const endDateTime = formatDateTime(booking.endTime);
            const statusColors = getStatusClasses(booking.status);

            return (
              <div
                key={booking._id}
                className="col" // Necessary for Bootstrap grid
              >
                {/* Booking Card - Using Bootstrap Card structure */}
                <div className="card shadow-sm border-0 h-100">
                  {/* Status Banner */}
                  <div className={`card-header p-3 d-flex align-items-center justify-content-between border-bottom ${statusColors.banner}`}>
                    <div className="d-flex align-items-center gap-2">
                      {getStatusIcon(booking.status)}
                      <span className="fw-bold text-uppercase small">
                        {booking.status}
                      </span>
                    </div>
                    <div className="d-flex align-items-center gap-1 small fw-bold">
                      <DollarSign className="w-4 h-4" />
                      {booking.pricePaid} {booking.currency}
                    </div>
                  </div>

                  <div className="card-body">
                    {/* Teacher & Student Info - Using Bootstrap Gutters */}
                    <div className="row g-3 mb-3">
                      <div className="col-6">
                        <div className="p-3 border rounded-2 bg-primary-subtle border-primary-subtle">
                          <div className="d-flex align-items-center gap-2 mb-2">
                            <User className="w-4 h-4 text-primary" />
                            <span className="text-xs fw-bold text-primary text-uppercase">Teacher</span>
                          </div>
                          <p className="fw-bold text-dark small mb-1">{booking.teacherId.fullName}</p>
                          <p className="text-xs text-secondary text-truncate">{booking.teacherId.email}</p>
                        </div>
                      </div>

                      <div className="col-6">
                        <div className="p-3 border rounded-2 bg-success-subtle border-success-subtle">
                          <div className="d-flex align-items-center gap-2 mb-2">
                            <User className="w-4 h-4 text-success" />
                            <span className="text-xs fw-bold text-success text-uppercase">Student</span>
                          </div>
                          <p className="fw-bold text-dark small mb-1">{booking.studentId.fullName}</p>
                          <p className="text-xs text-secondary text-truncate">{booking.studentId.email}</p>
                        </div>
                      </div>
                    </div>

                    {/* Date & Time */}
                    <div className="bg-light p-3 rounded-2 mb-3 border">
                      <div className="d-flex align-items-center justify-content-between mb-3">
                        <div className="d-flex align-items-center gap-3">
                          <Calendar className="w-5 h-5 text-primary" />
                          <div>
                            <p className="small fw-bold text-dark mb-0">{startDateTime.date}</p>
                            <p className="text-xs text-secondary mb-0">Date</p>
                          </div>
                        </div>
                        <div className="d-flex align-items-center gap-3">
                          <Clock className="w-5 h-5 text-primary" />
                          <div>
                            <p className="small fw-bold text-dark mb-0">
                              {startDateTime.time} - {endDateTime.time}
                            </p>
                            <p className="text-xs text-secondary mb-0">{booking.durationMinutes} minutes</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Notes & Cancel Reason */}
                    {booking.meta?.notes && (
                      <div className="p-3 mb-3 border rounded-2 bg-primary-subtle border-primary-subtle">
                        <p className="text-xs fw-bold text-primary mb-1 text-uppercase">Notes</p>
                        <p className="small text-dark mb-0">{booking.meta.notes}</p>
                      </div>
                    )}

                    {booking.cancelReason && (
                      <div className="p-3 mb-0 border rounded-2 bg-danger-subtle border-danger-subtle">
                        <p className="text-xs fw-bold text-danger mb-1 text-uppercase">Cancellation Reason</p>
                        <p className="small text-dark mb-0">{booking.cancelReason}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* No Results */}
        {filteredBookings.length === 0 && (
          <div className="bg-white rounded-lg shadow-sm p-5 text-center mt-5">
            <div className="w-16 h-16 bg-light rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3">
              <Calendar className="w-8 h-8 text-secondary" />
            </div>
            <h3 className="text-xl fw-bold text-dark mb-2">No Bookings Found</h3>
            <p className="text-secondary">No bookings match the selected filter.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default HomeServices;