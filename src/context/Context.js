import React, { createContext, useState, useEffect } from "react";
import axios from "axios";

export const MyContext = createContext();
const URL = process.env.REACT_APP_API_URL;
const token = localStorage.getItem("admintoken");

const Context = ({ children }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [userGrowthData, setUserGrowthData] = useState(null); // State to hold the response data

  const token = localStorage.getItem("admintoken");

  // Simple function to fetch user growth data without useCallback
  const fetchUserGrowth = async () => {
    if (!token) {
        setError("Admin token not found in localStorage.");
        return;
    }
    
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(`${URL}/api/v1/admin/analytics/user-growth`, {
      
      });

      if (response.data.success) {
        setUserGrowthData(response.data.data); // Store only the array from the 'data' field
      } else {
        setError("Failed to fetch user growth data: Server reported failure.");
        setUserGrowthData(null);
      }

    } catch (err) {
      console.error("Error fetching user growth:", err);
      setError(err.message || "An unknown error occurred during fetch.");
      setUserGrowthData(null);
    } finally {
      setLoading(false);
    }
  };

  // Effect to call the fetch function when the component mounts
  useEffect(() => {
    fetchUserGrowth();
  }, []); // Empty dependency array means it runs once on mount

  const valData = {
    loading,
    error,
    userGrowthData, // Expose the fetched data
    fetchUserGrowth, // Expose the function to allow re-fetching if needed
  };
  
  return <MyContext.Provider value={valData}>{children}</MyContext.Provider>;
};

export default Context;