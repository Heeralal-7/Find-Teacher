import React, { createContext, useState, useCallback,useEffect } from "react";
import axios from "axios";

export const MyContext = createContext();

const URL = process.env.REACT_APP_API_URL;
const tokenS = localStorage.getItem("admintoken");
const token = localStorage.getItem("token");

const Context = ({ children }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Post API for About Us--------------
  const createAboutUs = async (fieldName, fieldValue) => {
    setLoading(true);
    setError(null);

    try {
      const response = await axios.post(`${URL}/aboutus/createAboutUs`, {
        fieldName,
        fieldValue,
      });

      return response.data;
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
      return {
        success: 0,
        message: err.response?.data?.message || "Server error",
      };
    } finally {
      setLoading(false);
    }
  };
  // ----------------Post api of Legal services----------
  const createConsultService = async (service) => {
    try {
      const response = await axios.post(
        `${URL}/consult-service/createconsultservice`,
        { service }
      );
      if (response.data.success) {
        console.log("Service created:", response.data.data);
        return response.data;
      } else {
        console.log("Backend error:", response.data.message);
        return response.data;
      }
    } catch (error) {
      if (error.response) {
        console.error("Server error:", error.response.data.message);
        return error.response.data;
      } else {
        console.error("Network error:", error.message);
        return {
          success: 0,
          message: "Network error. Please check your connection.",
        };
      }
    }
  };
  // -----------Login post api start---------
const [currentUser, setCurrentUser] = useState(null);

  // Login function
  const loginUser = async (credentials) => {
    setLoading(true);
    setError(null);

    try {
      const response = await axios.post(`${URL}/admin/login`, credentials);

      if (response.data.success === 1) {
        setCurrentUser(response.data.details);

        // ✅ Always save token with consistent key
        localStorage.setItem("adminToken", response.data.token);

        return {
          success: true,
          token: response.data.token,
          message: response.data.message || "Login successful!"
        };
      } else {
        return { success: false, message: response.data.message };
      }
    } catch (err) {
      const errorMsg = err.response?.data?.message || err.message;
      setError(errorMsg);
      return { success: false, message: errorMsg };
    } finally {
      setLoading(false);
    }
  };


  // Logout function
  const logoutUser = () => {
    setCurrentUser(null);
    localStorage.removeItem("admintoken");
  };
  // -----------Login post api END---------
  // -------serviceType post api Start---------
  // Create service function
  const createService = async (serviceData) => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.post(
        `${URL}/service/cretaeservice`,
        serviceData
      );
      return response.data;
    } catch (err) {
      setError(err.response?.data?.message || err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Create service scope function
  const createServiceScope = async (scopeData) => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.post(
        `${URL}/service/ServiceScope`,
        scopeData
      );
      return response.data;
    } catch (err) {
      setError(err.response?.data?.message || err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };
  // ---------serviceType post api End---------

  // ------Get all Posted Property Start---------

  const [properties, setProperties] = useState([]);

  const getAllProperties = async () => {
    setLoading(true);
    setError(null); // Reset error before request

    try {
      const res = await axios.get(`${URL}/property/getproperty`, {
        headers: {
          token: tokenS,
        },
      });

      if (res.data.success) {
        setProperties(res.data.details);
      } else {
        setError("Failed to fetch properties");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Error fetching properties");
    } finally {
      setLoading(false);
    }
  };



const updatePropertyStatus = async (id, status) => {
  try {
    const res = await axios.patch(
      `${URL}/property/update-property-status/${id}`,
      { verifyStatus: status }, // Changed from 'status' to 'verifyStatus' to match backend
      {
        headers: {
          Authorization: `Bearer ${tokenS}`, // Changed from 'token' to 'Authorization'
        }
      }
    );

    if (res.data.success) {
      // Update local state
      setProperties(prev =>
        prev.map(prop => 
          prop._id === id ? { ...prop, verifyStatus: status } : prop
        )
      );
      return true; // Indicate success
    } else {
      setError(res.data.message || "Status update failed");
      return false;
    }
  } catch (err) {
    setError(err.response?.data?.message || "Update failed");
    return false;
  }
};

  // ------Get all Posted Property End---------
  // ------- Contact Us Api Start --------
  const [contact, setContact] = useState([]);
  const getAllContactus = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(`${URL}/contact/getcontact`, {
        headers: {
          token: tokenS,
        },
      });

      console.log("API Response:", response); // Debug log

      // More flexible response handling
      if (response.data) {
        // If the data is in response.data directly
        if (Array.isArray(response.data)) {
          setContact(response.data);
        }
        // If the data is in response.data.data
        else if (response.data.data && Array.isArray(response.data.data)) {
          setContact(response.data.data);
        }
        // If there's a success flag
        else if (response.data.success) {
          setContact(response.data.data || []);
        } else {
          setContact([]);
          setError("Unexpected response format");
        }
      } else {
        setError("No data received");
      }
    } catch (err) {
      console.error("API Error:", err); // Debug log
      setError(
        err.response?.data?.message ||
          err.message ||
          "Error fetching contact messages"
      );
    } finally {
      setLoading(false);
    }
  };

  // ------- Delete Contact Api Start --------

  const deleteContact = async (id) => {
    try {
      setLoading(true);
      setError(null);

      const response = await axios.delete(
        `${URL}/contact/deletecontact/${id}`,
        {
          headers: {
            token: tokenS,
          },
        }
      );

      setLoading(false);
      return response.data; // Returns { success: 1, message, data }
    } catch (err) {
      setLoading(false);
      setError(err.response?.data?.message || "Failed to delete contact");
      throw err; // Re-throw to handle in component if needed
    }
  };
  // ------- Delete Contact Api End

  // ------- Contact Us Api End --------

  const [homeServices, setHomeServices] = useState([]);

  const fetchHomeServices = async () => {
    setLoading(true);
    setError(null); // Reset error before making request
    try {
      const tokenS = localStorage.getItem("token");
      const response = await axios.get(`${URL}/service/gethome-service`, {
        headers: { Authorization: `Bearer ${tokenS}` },
      });

      if (response.data.success) {
        // Ensure all services have a default status if not set
        const servicesWithStatus = response.data.data.map((service) => ({
          ...service,
          serviceStatus: service.serviceStatus || "0", // Default to '0' (pending)
        }));
        setHomeServices(servicesWithStatus);
      } else {
        setError(response.data.message || "Failed to fetch home services");
      }
    } catch (error) {
      console.error("fetchHomeServices error:", error);
      setError(error.response?.data?.message || error.message);
    } finally {
      setLoading(false);
    }
  };

  const updateServiceStatus = async (id, status) => {
    try {
      const tokenS = localStorage.getItem("token");

      // Ensure status is sent as string
      const statusString = String(status);

      const response = await axios.patch(
        `${URL}/service/update-home-service/${id}`,
        { serviceStatus: statusString },
        { headers: { Authorization: `Bearer ${tokenS}` } }
      );

      if (response.data.success) {
        // Update local state
        setHomeServices((prev) =>
          prev.map((service) =>
            service._id === id
              ? { ...service, serviceStatus: statusString }
              : service
          )
        );

        // Optional: Show success message
        console.log("Status updated successfully");
      } else {
        setError(response.data.message || "Failed to update status");
      }
    } catch (error) {
      console.error("updateServiceStatus error:", error);
      setError(error.response?.data?.message || error.message);
    }
  }; // -------Home Services End ------
  // -----Legal services------
  const [legalServices, setLegalServices] = useState([]);

  // Get all legal services
  const fetchLegalServices = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const token = localStorage.getItem("token");
      const response = await axios.get(
        `${URL}/consultation-booking/getlegalService`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setLegalServices(response.data.data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch legal services");
    } finally {
      setLoading(false);
    }
  }, []);

 // Update legal service status
const updateLegalServiceStatus = useCallback(async (id, status) => {
  setLoading(true);
  setError(null);
  try {
    const token = localStorage.getItem("token");
    const response = await axios.patch(
      `${URL}/consultation-booking/updateLegalServiceStatus/${id}`,
      { status }, // Make sure this matches your backend expectation
      {
        headers: {
          Authorization: `Bearer ${token}`, // Changed from 'token' to 'Authorization'
          "Content-Type": "application/json"
        }
      }
    );

    // Update local state
    setLegalServices(prev =>
      prev.map(service =>
        service._id === id ? { ...service, status } : service
      )
    );

    return response.data;
  } catch (err) {
    setError(err.response?.data?.message || "Failed to update status");
    throw err;
  } finally {
    setLoading(false);
  }
}, []);
  // -----Legal services End------

  //-------Guideline post api--------
  // Create Guideline function
 const [saving, setSaving] = useState(false);
 const createGuideline = async (formData) => {
    setSaving(true);
    setError(null);

    try {
      // ✅ Always get token fresh from localStorage
      const tokenS = localStorage.getItem("admintoken");

      const response = await axios.post(
        `${URL}/guidline/createguidline`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${tokenS}`, // change to { token: tokenS } if backend expects `req.headers.token`
            "Content-Type": "application/json"
          }
        }
      );

      return response.data;
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong");
      throw err;
    } finally {
      setSaving(false);
    }
  };



const updateGuidelineField = async (fieldName, value) => {
  setSaving(true);
  setError(null);
  
  try {
          const tokenS = localStorage.getItem("admintoken");

    const response = await axios.post(
      `${URL}/guidline/createguidline`,
      { [fieldName]: value },
      {
        headers: {
          token: tokenS,
          'Content-Type': 'application/json'
        }
      }
    );
    
    return response.data;
  } catch (err) {
    setError(err.response?.data?.message || "Something went wrong");
    throw err;
  } finally {
    setSaving(false);
  }
};

  //-------Guideline post api END--------

  // --------Packer Mover Services Start----
  // From City
  const createCityFrom = async (fromCity) => {
    try {
      const response = await axios.post(
        `${URL}/mover-service/create-from-city`,
        { fromCity },
        {
          headers: {
            token: tokenS,
          },
        }
      );
      if (response.data.success) {
        console.log("from city created:", response.data.data);
        return response.data;
      } else {
        console.log("Backend error:", response.data.message);
        return response.data;
      }
    } catch (error) {
      if (error.response) {
        console.error("Server error:", error.response.data.message);
        return error.response.data;
      } else {
        console.error("Network error:", error.message);
        return {
          success: 0,
          message: "Network error. Please check your connection.",
        };
      }
    }
  };

  // To City
  const createCityTo = async (toCity) => {
    try {
      const response = await axios.post(
        `${URL}/mover-service/create-to-city`,
        { toCity },
        {
          headers: {
            token: tokenS,
          },
        }
      );
      if (response.data.success) {
        console.log("To city created:", response.data.data);
        return response.data;
      } else {
        console.log("Backend error:", response.data.message);
        return response.data;
      }
    } catch (error) {
      if (error.response) {
        console.error("Server error:", error.response.data.message);
        return error.response.data;
      } else {
        console.error("Network error:", error.message);
        return {
          success: 0,
          message: "Network error. Please check your connection.",
        };
      }
    }
  };
  // Property Size
  const createPropertySize = async (propertySize) => {
    try {
      const response = await axios.post(
        `${URL}/mover-service/create-propertySize`,
        { propertySize },
        {
          headers: {
            token: tokenS,
          },
        }
      );
      if (response.data.success) {
        console.log("To city created:", response.data.data);
        return response.data;
      } else {
        console.log("Backend error:", response.data.message);
        return response.data;
      }
    } catch (error) {
      if (error.response) {
        console.error("Server error:", error.response.data.message);
        return error.response.data;
      } else {
        console.error("Network error:", error.message);
        return {
          success: 0,
          message: "Network error. Please check your connection.",
        };
      }
    }
  };

    const [moverServices, setMoverServices] = useState([]);


  // POST: Create Packer Mover Service
 

  // PATCH: Update Mover Status
  const updateMoverStatus = useCallback(async (id, status) => {
    setLoading(true);
    try {
      if (!["0", "1", "2"].includes(status)) {
        throw new Error("Status must be 0, 1, or 2");
      }

      const response = await axios.patch(
        `${URL}/mover-service/update-mover-service/${id}`,
        { moverStatus: status },
        {
          headers: {
            token: tokenS,
          },
        }
      );

      setMoverServices(prev =>
        prev.map(service =>
          service._id === id ? response.data.data : service
        )
      );

      return {
        success: true,
        message: "Status updated successfully",
        data: response.data.data,
      };
    } catch (err) {
      setError(err.response?.data?.message || err.message);
      return {
        success: false,
        message: err.response?.data?.message || "Failed to update status",
      };
    } finally {
      setLoading(false);
    }
  }, []);

  // GET: Fetch Single Mover Service by ID
  const getMoverServiceById = useCallback(async (id) => {
    setLoading(true);
    try {
      const response = await axios.get(
        `${URL}/mover-service/get-mover-service/${id}`,
        {
          headers: {
            token: tokenS,
          },
        }
      );
      return {
        success: true,
        data: response.data.data,
      };
    } catch (err) {
      setError(err.response?.data?.message || err.message);
      return {
        success: false,
        message: err.response?.data?.message || "Failed to fetch service",
      };
    } finally {
      setLoading(false);
    }
  }, []);

  // GET: Fetch All Mover Services
  const getMoverServices = useCallback(async () => {
    setLoading(true);
    try {
      const response = await axios.get(
        `${URL}/mover-service/get-mover-service`,
        {
          headers: {
            token:tokenS,
          },
        }
      );
      setMoverServices(response.data.data);
      return {
        success: true,
        data: response.data.data,
      };
    } catch (err) {
      setError(err.response?.data?.message || err.message);
      return {
        success: false,
        message: err.response?.data?.message || "Failed to fetch services",
      };
    } finally {
      setLoading(false);
    }
  }, []);


  // --------Packer Mover Services End------
  // --------Property Type Start------
   const createPropertyType = useCallback(async (propertyType, showToast) => {
    setLoading(true);
    setError(null);
    try {
      const token = localStorage.getItem("token");
      const response = await axios.post(
        `${URL}/property/create-propertyType`,
        { propertyType },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      
      setLoading(false);
      
      // Show success toast if callback provided
      if (showToast) {
        showToast("success", response.data.message || "Property type created successfully!");
      }
      
      return {
        success: true,
        data: response.data.data
      };
    } catch (err) {
      setLoading(false);
      const errorMessage = err.response?.data?.error || 
                         err.response?.data?.message || 
                         err.message || 
                         "Failed to create property type";
      setError(errorMessage);
      
      // Show error toast if callback provided
      if (showToast) {
        showToast("error", errorMessage);
      }
      
      return {
        success: false
      };
    }
  }, []);

  // for construction phase
  const createConstructionPhase = useCallback(async (constructionPhase, showToast) => {
  setLoading(true);
  setError(null);
  try {
    const token = localStorage.getItem("token");
    const response = await axios.post(
      `${URL}/property/create-construction-phase`,
      { construction: constructionPhase },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    
    setLoading(false);
    
    if (showToast) {
      showToast("success", response.data.message || "Construction phase created successfully!");
    }
    
    return {
      success: true,
      data: response.data.data
    };
  } catch (err) {
    setLoading(false);
    const errorMessage = err.response?.data?.message || 
                       err.message || 
                       "Failed to create construction phase";
    
    if (showToast) {
      showToast("error", errorMessage);
    }
    
    return {
      success: false
    };
  }
}, []);

// spatial

const [getUserStats, setGetUserStats] = useState([]);
const fetchUserStats = async () => {
    try {
      const response = await axios.get(`${URL}/service/getUserStats`);
      if (response.data.success) {
        setGetUserStats(response.data.data);
      }
    } catch (error) {
      console.error("Error fetching user stats:", error);
    }
  };

  useEffect(() => {
    fetchUserStats();
  }, []);


 const [userPropertyStats, setUserPropertyStats] = useState(null);

  const fetchuserpropertystats = async () => {
    try {
      const res = await axios.get(`${URL}/service/getUserPropertyStats`);
      if (res.data.success === 1) {
        setUserPropertyStats(res.data);
      }
    } catch (error) {
      console.error("Error fetching user property stats:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchuserpropertystats();
  }, []);



const [latestProperties, setLatestProperties] = useState([]);

  // 🔹 Latest Properties fetch function
  const fetchLatestProperties = async () => {
    try {
      const res = await axios.get(`${URL}/togouser/getLatestProperties`);
      if (res.data.success === 1) {
        setLatestProperties(res.data.data || []);
      }
    } catch (err) {
      console.error("Error fetching latest properties:", err);
    }
  };
  // --------Property Type End------
  // -------------------cities----------------
const createCities = async (cityName) => { // 1. Changed parameter name for clarity
  try {
    const response = await axios.post(
      `${URL}/cities/create-city`,
      { city: cityName }, 
      {
        headers: {
          token: tokenS,
        },
      }
    );
    if (response.data.success) {
      console.log("city created:", response.data.data);
      return response.data;
    } else {
      console.log("Backend error:", response.data.message);
      return response.data;
    }
  } catch (error) {
    if (error.response) {
      console.error("Server error:", error.response.data.message);
      return error.response.data;
    } else {
      console.error("Network error:", error.message);
      return {
        success: 0,
        message: "Network error. Please check your connection.",
      };
    }
  }
};

  // -------------Forgot Password------
   const [successMessage, setSuccessMessage] = useState(null);


  /**
   * forgotPassword Function
   * This function will be called from your component.
   * @param {object} data - Contains email, newPassword, and confirmPassword.
   * @returns {boolean} - True for success, false for failure.
   */
  const forgotPassword = async (data) => {
    // Reset state before starting
    setLoading(true);
    setError(null);
    setSuccessMessage(null);

    try {
      const response = await axios.post(`${URL}/admin/update-password`,
        {        
        email: data.email,
        newPassword: data.newPassword,
        confirmPassword: data.confirmPassword,
      });

      // Handle the successful response
      setSuccessMessage(response.data.message);
      setLoading(false);
      return true; // Indicate success

    } catch (err) {
     
      const errorMessage = err.response?.data?.message || 'An unexpected error occurred.';
      setError(errorMessage);
      setLoading(false);
      return false; 
    }
  };
    const clearMessages = () => {
    setError(null);
    setSuccessMessage(null);
  }


  const editProfile = async (id, data) => {
    // --- डीबगिंग लॉग 1: फ़ंक्शन कॉल की जाँच करें ---
    console.log('[AuthContext] editProfile function called with ID:', id, 'and Data:', data);
    
    setLoading(true);
    setError(null);

    try {
      const formData = new FormData();
      if (data.name) formData.append('name', data.name);
      if (data.email) formData.append('email', data.email);
      if (data.profileImage) formData.append('profileImage', data.profileImage);
      
      // --- डीबगिंग लॉग 2: FormData की सामग्री की जाँच करें ---
      // नोट: सीधे formData को लॉग करने से वह खाली दिखाई देगा। इसलिए हम उसके मानों को इस तरह लॉग करते हैं।
      console.log('[AuthContext] FormData content:', {
        name: formData.get('name'),
        email: formData.get('email'),
        profileImage: formData.get('profileImage') // यह एक File ऑब्जेक्ट दिखाएगा
      });

      const token = localStorage.getItem('adminToken');

      const response = await axios.put(
        `${URL}/admin/edit-profile/${id}`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
            'Authorization': `Bearer ${token}`
          },
        }
      );

      // --- डीबगिंग लॉग 3: सफल API प्रतिक्रिया की जाँच करें ---
      console.log('[AuthContext] API Success Response:', response.data);

      if (response.data.success === 1) {
        setCurrentUser(response.data.details);
        return {
          success: true,
          message: response.data.message || "Profile updated successfully!",
          details: response.data.details
        };
      } else {
        return { success: false, message: response.data.message };
      }
    } catch (err) {
      // --- डीबगिंग लॉग 4: API कॉल में एरर को पकड़ें ---
      console.error('[AuthContext] API Call Failed. Full error object:', err);
      if (err.response) {
        // सर्वर ने एक स्टेटस कोड के साथ प्रतिक्रिया दी जो 2xx रेंज से बाहर है
        console.error('[AuthContext] Error Response Data:', err.response.data);
        console.error('[AuthContext] Error Response Status:', err.response.status);
      } else if (err.request) {
        // अनुरोध किया गया था लेकिन कोई प्रतिक्रिया नहीं मिली
        console.error('[AuthContext] No response received. Request details:', err.request);
      } else {
        // अनुरोध सेट अप करते समय कुछ हुआ
        console.error('[AuthContext] Error setting up request:', err.message);
      }

      const errorMsg = err.response?.data?.message || err.message;
      setError(errorMsg);
      return { success: false, message: errorMsg };
    } finally {
      setLoading(false);
    }
  };
const fetchUserProfile = async () => {
  // --- डीबगिंग लॉग 1: फ़ंक्शन कॉल की जाँच करें ---
  console.log('[AuthContext] fetchUserProfile function called');
  
  setLoading(true);
  setError(null);

  try {
    // localStorage से टोकन प्राप्त करें
    const token = localStorage.getItem('admintoken');

    // यदि टोकन मौजूद नहीं है, तो अनुरोध न भेजें
    if (!token) {
      throw new Error("Authentication token not found.");
    }

    // --- डीबगिंग लॉग 2: भेजे जाने वाले टोकन की जाँच करें ---
    console.log('[AuthContext] Using token for API call:', token);

    const response = await axios.get(
      `${URL}/admin/profile`, // एंडपॉइंट URL
      {
        headers: {
          token: token
        },
      }
    );

    // --- डीबगिंग लॉग 3: सफल API प्रतिक्रिया की जाँच करें ---
    console.log('[AuthContext] API Success Response:', response.data);

    if (response.data.success === 1) {
      // currentUser स्टेट को सर्वर से प्राप्त डेटा के साथ अपडेट करें
      setCurrentUser(response.data.details); 
      return {
        success: true,
        message: "Profile fetched successfully!",
        details: response.data.details
      };
    } else {
      // अगर API सफलता का संकेत नहीं देता है
      throw new Error(response.data.message || "Failed to fetch profile.");
    }
  } catch (err) {
    // --- डीबगिंग लॉग 4: API कॉल में एरर को पकड़ें ---
    console.error('[AuthContext] API Call Failed. Full error object:', err);
    if (err.response) {
      console.error('[AuthContext] Error Response Data:', err.response.data);
      console.error('[AuthContext] Error Response Status:', err.response.status);
    } else if (err.request) {
      console.error('[AuthContext] No response received. Request details:', err.request);
    } else {
      console.error('[AuthContext] Error setting up request:', err.message);
    }

    const errorMsg = err.response?.data?.message || err.message;
    setError(errorMsg);
    return { success: false, message: errorMsg };
  } finally {
    setLoading(false);
  }
};


      const logout = () => {
      setCurrentUser(null);
      localStorage.removeItem('admintoken');
      console.log('[AuthContext] User logged out.');
  };

  const valData = {
    createAboutUs,
    loading,
    error,
    setError,
    createConsultService,
    currentUser,
    loginUser,
    logoutUser,
    createService,
    createServiceScope,
    createGuideline,
    properties,
    updatePropertyStatus,
    getAllProperties,
    getAllContactus,
    contact,
    deleteContact,
    homeServices,
    updateServiceStatus,
    fetchHomeServices,
    legalServices,
    fetchLegalServices,
    updateLegalServiceStatus,
    createCityFrom,
    createCityTo,
    createPropertySize,
   moverServices,
   getMoverServices,
   getMoverServiceById,
   updateMoverStatus,
   createPropertyType,
   createConstructionPhase,
   getUserStats,
   userPropertyStats,
   updateGuidelineField,
   latestProperties,
   fetchLatestProperties,
   createCities,
   successMessage,
   forgotPassword,
   clearMessages,
   editProfile,
   logout,
   fetchUserProfile
  };

  return <MyContext.Provider value={valData}>{children}</MyContext.Provider>;
};

export default Context;
