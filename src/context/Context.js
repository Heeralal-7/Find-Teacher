import React, { createContext, useState, useEffect, useRef } from "react";
import axios from "axios";

export const MyContext = createContext();

const Context = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  ///////// Admin panel /////////////////////////////////
  const [bookings, setBookings] = useState([]);
  const API_BASE = process.env.REACT_APP_API_URL;
  
  // Use ref to track initial load
  const initialLoadRef = useRef(true);

  // Get token from localStorage
  const getAuthToken = () => {
    return localStorage.getItem("admintoken");
  };

  // Fetch all bookings
  const fetchBookings = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const token = getAuthToken();
      if (!token) {
        throw new Error('Authentication token not found. Please login again.');
      }
      
      const apiUrl = `${API_BASE}/api/v1/admin/sessions`;
      console.log('🔐 Fetching data with token from:', apiUrl);
      
      const config = {
        timeout: 15000,
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
          'ngrok-skip-browser-warning': 'true',
          'Cache-Control': 'no-cache, no-store, must-revalidate',
          'Pragma': 'no-cache',
          'Expires': '0'
        },
        withCredentials: false,
        params: {
          _t: Date.now() // Add timestamp to prevent caching
        }
      };

      const response = await axios.get(apiUrl, config);
      
      console.log('✅ Full API Response:', response);
      console.log('📊 Response Data:', response.data);
      
      // Handle different response structures
      if (response.data) {
        let bookingsData = [];
        
        if (Array.isArray(response.data)) {
          bookingsData = response.data;
        } else if (response.data.success && Array.isArray(response.data.data)) {
          bookingsData = response.data.data;
        } else if (response.data.data && Array.isArray(response.data.data)) {
          bookingsData = response.data.data;
        } else if (response.data.bookings && Array.isArray(response.data.bookings)) {
          bookingsData = response.data.bookings;
        } else {
          console.warn('⚠️ Unexpected data structure:', response.data);
          throw new Error('Unexpected data structure from API');
        }
        
        console.log('🎯 Success! Bookings data:', bookingsData);
        setBookings(bookingsData);
        setError(null); // Clear any previous errors
      } else {
        throw new Error('No data received from API');
      }
    } catch (err) {
      console.error('❌ Error fetching bookings:', err);
      
      let errorMessage = 'Failed to fetch bookings';
      
      if (err.code === 'NETWORK_ERROR' || err.code === 'ECONNREFUSED') {
        errorMessage = 'Unable to connect to server. Please check your internet connection and try again.';
      } else if (err.response) {
        // Handle specific HTTP status codes
        const status = err.response.status;
        
        if (status === 304) {
          errorMessage = 'Data not modified. Please try refreshing.';
        } else if (status === 401) {
          errorMessage = 'Authentication failed. Please login again.';
          // Optionally clear the invalid token
          localStorage.removeItem("admintoken");
        } else if (status === 403) {
          errorMessage = 'Access denied. You do not have permission to view this data.';
        } else if (status === 404) {
          errorMessage = 'Requested resource not found.';
        } else if (status === 500) {
          errorMessage = 'Internal server error. Please try again later.';
        } else {
          errorMessage = `Server Error: ${status} - ${err.response.statusText}`;
        }
        
        // Log response data for debugging
        if (err.response.data) {
          console.error('📋 Error response data:', err.response.data);
        }
      } else if (err.request) {
        errorMessage = 'No response from server. Please check if the server is running.';
      } else if (err.message.includes('Authentication token')) {
        errorMessage = err.message;
      } else {
        errorMessage = `Error: ${err.message}`;
      }
      
      setError(errorMessage);
      // Don't clear bookings on error to keep existing data
    } finally {
      setLoading(false);
      initialLoadRef.current = false;
    }
  };

  // Get booking by ID
  const getBookingById = (id) => {
    return bookings.find(booking => booking._id === id);
  };

  // Get bookings by status
  const getBookingsByStatus = (status) => {
    if (status === 'all') return bookings;
    return bookings.filter(booking => booking.status === status);
  };

  // Get bookings by teacher ID
  const getBookingsByTeacherId = (teacherId) => {
    return bookings.filter(booking => booking.teacherId?._id === teacherId);
  };

  // Get bookings by student ID
  const getBookingsByStudentId = (studentId) => {
    return bookings.filter(booking => booking.studentId?._id === studentId);
  };

  // Refresh bookings
  const refreshBookings = () => {
    fetchBookings();
  };

  // Get available statuses
  const getAvailableStatuses = () => {
    return ['all', ...new Set(bookings.map(b => b.status).filter(Boolean))];
  };

  // Check if user is authenticated
  const isAuthenticated = () => {
    return !!getAuthToken();
  };

  // Load bookings on provider mount
  useEffect(() => {
    if (initialLoadRef.current) {
      fetchBookings();
    }
  }, []);

  const valData = {
    loading,
    error,
    bookings,
    fetchBookings: refreshBookings,
    getBookingById,
    getBookingsByStatus,
    getBookingsByTeacherId,
    getBookingsByStudentId,
    refreshBookings,
    getAvailableStatuses,
    isAuthenticated,
    isInitialLoad: initialLoadRef.current
  };
  
  return <MyContext.Provider value={valData}>{children}</MyContext.Provider>;
};

export default Context;