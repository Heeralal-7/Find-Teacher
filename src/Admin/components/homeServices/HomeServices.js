import React, { useContext, useState } from 'react';
import { Calendar, Clock, DollarSign, User, CheckCircle, XCircle, AlertCircle, RefreshCw } from 'lucide-react';
import { MyContext } from '../../../context/Context';

function HomeServices() {
  const {
    bookings,
    loading,
    error,
    refreshBookings,
    getAvailableStatuses,
    isInitialLoad
  } = useContext(MyContext);

  const [filterStatus, setFilterStatus] = useState('all');

  // Updated to use Bootstrap contextual classes
  const getStatusClasses = (status) => {
    switch (status) {
      case 'completed':
        return { banner: 'bg-success-subtle text-success border-success', icon: 'text-success' };
      case 'accepted':
        return { banner: 'bg-info-subtle text-info border-info', icon: 'text-info' };
      case 'pending':
        return { banner: 'bg-warning-subtle text-warning border-warning', icon: 'text-warning' };
      case 'rejected':
        return { banner: 'bg-danger-subtle text-danger border-danger', icon: 'text-danger' };
      case 'cancelled':
        return { banner: 'bg-secondary-subtle text-secondary border-secondary', icon: 'text-secondary' };
      case 'no-show':
        return { banner: 'bg-dark-subtle text-dark border-dark', icon: 'text-dark' };
      default:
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
      case 'cancelled':
        return <XCircle className={`w-4 h-4 ${classes.icon}`} />;
      default:
        return <AlertCircle className={`w-4 h-4 ${classes.icon}`} />;
    }
  };

  const formatDateTime = (dateString) => {
    try {
      const date = new Date(dateString);
      return {
        date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        time: date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })
      };
    } catch (error) {
      console.error('Invalid date format:', dateString);
      return { date: 'Invalid Date', time: 'Invalid Time' };
    }
  };

  const filteredBookings = filterStatus === 'all' 
    ? bookings 
    : bookings.filter(b => b.status === filterStatus);

  const getButtonClasses = (status) => {
    return filterStatus === status
      ? 'btn btn-primary shadow-sm'
      : 'btn btn-light text-secondary';
  };

  const availableStatuses = getAvailableStatuses();

  // Error state display - REMOVED API URL FROM DISPLAY
  if (error && !loading && bookings.length === 0) {
    return (
      <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #f5e6ff 0%, #e9d5ff 100%)' }} className="d-flex align-items-center justify-content-center p-3">
        <div className="text-center">
          <div className="alert alert-danger" role="alert">
            <h4 className="alert-heading">Unable to Load Data</h4>
            <p className="mb-3">{error}</p>
            <div className="mt-3">
              <button 
                className="btn btn-primary"
                onClick={refreshBookings}
              >
                <RefreshCw className="w-4 h-4 me-2" />
                Try Again
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (loading && isInitialLoad) {
    return (
      <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #f5e6ff 0%, #e9d5ff 100%)' }} className="d-flex align-items-center justify-content-center p-3">
        <div className="text-center">
          <div className="spinner-border text-primary" role="status" style={{ width: '3rem', height: '3rem' }}>
            <span className="visually-hidden">Loading...</span>
          </div>
          <p className="mt-3 text-muted">Loading bookings data...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #f5e6ff 0%, #e9d5ff 100%)' }} className="py-8 px-3">
      <div className="container">
        {/* Header */}
        <div className="mb-5 pt-5 mt-3">
          <div className="d-flex justify-content-between align-items-center flex-wrap">
            <div>
              <h1 className="text-4xl fw-bold text-gray-800 mb-2">Booking Management</h1>
              <p className="text-secondary">Manage and track all your bookings in one place</p>
            </div>
            <button 
              className="btn btn-outline-primary"
              onClick={refreshBookings}
              disabled={loading}
            >
              <RefreshCw className={`w-4 h-4 me-2 ${loading ? 'spin' : ''}`} />
              {loading ? 'Refreshing...' : 'Refresh Data'}
            </button>
          </div>
          
          {/* Show error banner if there's an error but we have data */}
          {error && bookings.length > 0 && (
            <div className="alert alert-warning mt-3 d-flex align-items-center justify-content-between">
              <div>
                <strong>Note:</strong> {error}
              </div>
              <button 
                className="btn btn-sm btn-outline-warning"
                onClick={refreshBookings}
              >
                Retry
              </button>
            </div>
          )}
          
          {/* Debug info - REMOVED API URL */}
          <div className="alert alert-info mt-3">
            <small>
              <strong>Bookings Info:</strong> Loaded {bookings.length} bookings | 
              Filter: {filterStatus} ({filteredBookings.length} shown)
            </small>
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="bg-white rounded-lg shadow-sm p-3 mb-5 d-flex flex-wrap gap-2">
          {availableStatuses.map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`btn ${getButtonClasses(status)} me-2 mb-2`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
              <span className={`badge ms-2 ${filterStatus === status ? 'bg-white text-primary' : 'bg-primary text-white'}`}>
                {status === 'all' ? bookings.length : bookings.filter(b => b.status === status).length}
              </span>
            </button>
          ))}
        </div>

        {/* Loading overlay for refresh */}
        {loading && !isInitialLoad && (
          <div className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center" style={{ background: 'rgba(255,255,255,0.8)', zIndex: 1050 }}>
            <div className="text-center">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Refreshing...</span>
              </div>
              <p className="mt-2 text-muted">Refreshing data...</p>
            </div>
          </div>
        )}

        {/* Bookings Grid */}
        <div className="row row-cols-1 row-cols-lg-2 g-4">
          {filteredBookings.map((booking) => {
            const startDateTime = formatDateTime(booking.startTime);
            const endDateTime = formatDateTime(booking.endTime);
            const statusColors = getStatusClasses(booking.status);

            return (
              <div key={booking._id} className="col">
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
                      {booking.pricePaid || 0} {booking.currency || 'USD'}
                    </div>
                  </div>

                  <div className="card-body">
                    {/* Teacher & Student Info */}
                    <div className="row g-3 mb-3">
                      <div className="col-6">
                        <div className="p-3 border rounded-2 bg-primary-subtle border-primary-subtle">
                          <div className="d-flex align-items-center gap-2 mb-2">
                            <User className="w-4 h-4 text-primary" />
                            <span className="text-xs fw-bold text-primary text-uppercase">Teacher</span>
                          </div>
                          <p className="fw-bold text-dark small mb-1">{booking.teacherId?.fullName || 'N/A'}</p>
                          <p className="text-xs text-secondary text-truncate">{booking.teacherId?.email || 'N/A'}</p>
                        </div>
                      </div>

                      <div className="col-6">
                        <div className="p-3 border rounded-2 bg-success-subtle border-success-subtle">
                          <div className="d-flex align-items-center gap-2 mb-2">
                            <User className="w-4 h-4 text-success" />
                            <span className="text-xs fw-bold text-success text-uppercase">Student</span>
                          </div>
                          <p className="fw-bold text-dark small mb-1">{booking.studentId?.fullName || 'N/A'}</p>
                          <p className="text-xs text-secondary text-truncate">{booking.studentId?.email || 'N/A'}</p>
                        </div>
                      </div>
                    </div>

                    {/* Date & Time */}
                    <div className="bg-light p-3 rounded-2 mb-3 border">
                      <div className="d-flex align-items-center justify-content-between flex-wrap">
                        <div className="d-flex align-items-center gap-3 mb-2">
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
        {filteredBookings.length === 0 && bookings.length > 0 && (
          <div className="bg-white rounded-lg shadow-sm p-5 text-center mt-5">
            <div className="w-16 h-16 bg-light rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3">
              <Calendar className="w-8 h-8 text-secondary" />
            </div>
            <h3 className="text-xl fw-bold text-dark mb-2">No Bookings Match Filter</h3>
            <p className="text-secondary">No bookings match the "{filterStatus}" filter.</p>
            <button 
              className="btn btn-primary mt-3"
              onClick={() => setFilterStatus('all')}
            >
              Show All Bookings
            </button>
          </div>
        )}

        {bookings.length === 0 && !loading && (
          <div className="bg-white rounded-lg shadow-sm p-5 text-center mt-5">
            <div className="w-16 h-16 bg-light rounded-circle d-flex align-items-center justify-content-center mx-auto mb-3">
              <Calendar className="w-8 h-8 text-secondary" />
            </div>
            <h3 className="text-xl fw-bold text-dark mb-2">No Bookings Available</h3>
            <p className="text-secondary">No bookings found in the system.</p>
            <button 
              className="btn btn-primary mt-3"
              onClick={refreshBookings}
            >
              Refresh Data
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default HomeServices;