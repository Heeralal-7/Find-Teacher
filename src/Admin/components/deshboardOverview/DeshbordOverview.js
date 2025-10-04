import React, { useState, useEffect, useRef } from "react";
import axios from "axios";
import {
  TrendingUp,
  Users,
  GraduationCap,
  DollarSign,
  BookOpen,
  UserPlus,
  RefreshCw
} from "lucide-react";
import "../../../Admin/Assets/Css/DeshbordOverview.css";

// Multiple API URL options
const API_URLS = {
  ngrok: process.env.REACT_APP_API_URL,
};

const DeshbordOverview = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isLoadingStats, setIsLoadingStats] = useState(true);
  const [isLoadingUserGrowth, setIsLoadingUserGrowth] = useState(false);
  const [currentApiUrl, setCurrentApiUrl] = useState(API_URLS.ngrok); 
  const [error, setError] = useState(null);
  
  const isMountedRef = useRef(false);
  
  // Get token from localStorage
  const getAuthToken = () => {
    return localStorage.getItem("admintoken");
  };

  // Dashboard stats state
  const [dashboardStats, setDashboardStats] = useState([
    {
      title: "Total Teachers",
      value: 0,
      icon: GraduationCap,
      trend: "+0%",
      color: "green",
      description: "Registered teachers"
    },
    {
      title: "Total Students",
      value: 0,
      icon: Users,
      trend: "+0%",
      color: "blue",
      description: "Registered students"
    },
    {
      title: "Total Users",
      value: 0,
      icon: UserPlus,
      trend: "+0%",
      color: "purple",
      description: "All platform users"
    },
    {
      title: "Sessions/Classes",
      value: 0,
      icon: BookOpen,
      trend: "+0%",
      color: "orange",
      description: "Total bookings"
    },
    {
      title: "Revenue",
      value: "$0",
      icon: DollarSign,
      trend: "+0%",
      color: "red",
      description: "Total revenue generated"
    }
  ]);
  
  const [userGrowthData, setUserGrowthData] = useState([]);
  const [teacherPerformanceData, setTeacherPerformanceData] = useState([]);
  const [bookingsData, setBookingsData] = useState([]);

  // Configure axios defaults with cache-busting and token
  useEffect(() => {
    const token = getAuthToken();
    axios.defaults.headers.common['Accept'] = 'application/json';
    axios.defaults.headers.common['Content-Type'] = 'application/json';
    axios.defaults.headers.common['ngrok-skip-browser-warning'] = 'true';
    axios.defaults.headers.common['X-Requested-With'] = 'XMLHttpRequest';
    
    // Add Authorization header if token exists
    if (token) {
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    }
    
    // Force no caching
    axios.defaults.headers.common['Cache-Control'] = 'no-cache, no-store, must-revalidate';
    axios.defaults.headers.common['Pragma'] = 'no-cache';
    axios.defaults.headers.common['Expires'] = '0';
  }, []);

  // Test API connection with token
  const testApiConnection = async (url) => {
    try {
      const token = getAuthToken();
      if (!token) {
        throw new Error('Authentication token not found');
      }

      const timestamp = new Date().getTime();
      const endpoint = url ? `${url}/api/v1/admin/analytics/overview?_t=${timestamp}` : `/api/v1/admin/analytics/overview?_t=${timestamp}`;
      
      const response = await axios.get(endpoint, {
        timeout: 5000,
        headers: {
          'ngrok-skip-browser-warning': 'true',
          'Cache-Control': 'no-cache, no-store, must-revalidate',
          'Pragma': 'no-cache',
          'Expires': '0',
          'Authorization': `Bearer ${token}`
        }
      });
      return response.data && (response.data.success || response.data.data);
    } catch (error) {
      console.error('API connection test failed:', error.message);
      return false;
    }
  };

  const findWorkingApi = async () => {
    try {
      // Test ngrok first
      if (await testApiConnection(API_URLS.ngrok)) {
        setCurrentApiUrl(API_URLS.ngrok);
        return API_URLS.ngrok;
      }
      return null;
    } catch (error) {
      console.error('Error finding working API:', error);
      return null;
    }
  };

  // Enhanced API call with token and error handling
  const makeApiCall = async (endpoint, setData, setLoading) => {
    if (setLoading) setLoading(true);
    
    try {
      const token = getAuthToken();
      if (!token) {
        throw new Error('Authentication token not found. Please login again.');
      }

      // Add timestamp to prevent caching
      const timestamp = new Date().getTime();
      const separator = endpoint.includes('?') ? '&' : '?';
      const urlWithTimestamp = `${endpoint}${separator}_t=${timestamp}`;
      
      const url = currentApiUrl ? `${currentApiUrl}${urlWithTimestamp}` : urlWithTimestamp;
      
      const response = await axios.get(url, {
        timeout: 15000,
        headers: {
          'ngrok-skip-browser-warning': 'true',
          'X-Requested-With': 'XMLHttpRequest',
          'Authorization': `Bearer ${token}`,
          'Cache-Control': 'no-cache, no-store, must-revalidate',
          'Pragma': 'no-cache',
          'Expires': '0'
        }
      });

      const data = response.data;

      if (data && data.success) {
        setData(data.data);
        setError(null); // Clear any previous errors
      } else if (data && data.data) {
        setData(data.data);
        setError(null);
      } else if (data) {
        setData(data);
        setError(null);
      }
      
      console.log(`✅ Fresh data loaded from ${endpoint} (Status: ${response.status}) via ${currentApiUrl || 'Direct'}`);
    } catch (error) {
      console.error(`❌ Error fetching ${endpoint}:`, error);
      
      let errorMessage = 'Failed to fetch data';
      
      if (error.code === 'NETWORK_ERROR' || error.code === 'ECONNREFUSED') {
        errorMessage = 'Unable to connect to server. Please check your internet connection.';
      } else if (error.response) {
        const status = error.response.status;
        
        if (status === 304) {
          errorMessage = 'Data not modified. Please try refreshing.';
        } else if (status === 401) {
          errorMessage = 'Authentication failed. Please login again.';
          localStorage.removeItem("admintoken");
        } else if (status === 403) {
          errorMessage = 'Access denied. You do not have permission to view this data.';
        } else if (status === 404) {
          errorMessage = 'Requested resource not found.';
        } else if (status === 500) {
          errorMessage = 'Internal server error. Please try again later.';
        } else {
          errorMessage = `Server Error: ${status}`;
        }
      } else if (error.request) {
        errorMessage = 'No response from server. Please check if the server is running.';
      } else if (error.message.includes('Authentication token')) {
        errorMessage = error.message;
      } else {
        errorMessage = `Error: ${error.message}`;
      }
      
      setError(errorMessage);
    } finally {
      if (setLoading) setLoading(false);
    }
  };

  const formatMonth = (monthStr) => {
    if (!monthStr) return 'N/A';
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const parts = monthStr.split('-');
    if (parts.length >= 2) {
      const monthIndex = parseInt(parts[1]) - 1;
      return `${months[monthIndex]} ${parts[0]}`;
    }
    return monthStr;
  };

  // Data Fetching Functions
  const fetchOverviewData = async () => {
    await makeApiCall(
      '/api/v1/admin/analytics/overview',
      (data) => {
        const stats = [
          {
            title: "Total Teachers",
            value: data.totalTeachers || 0,
            icon: GraduationCap,
            color: "green",
            description: "Registered teachers"
          },
          {
            title: "Total Students",
            value: data.totalStudents || 0,
            icon: Users,
            color: "blue",
            description: "Registered students"
          },
          {
            title: "Total Users",
            value: data.totalUsers || 0,
            icon: UserPlus,
            color: "purple",
            description: "All platform users"
          },
          {
            title: "Sessions/Classes",
            value: data.totalSessions || 0,
            icon: BookOpen,
            color: "orange",
            description: "Total bookings"
          },
          {
            title: "Revenue",
            value: `$${(data.totalRevenue || 0).toLocaleString()}`,
            icon: DollarSign,
            color: "red",
            description: "Total revenue generated"
          },
        ];
        setDashboardStats(stats);
      },
      setIsLoadingStats
    );
  };

  const fetchUserGrowth = async () => {
    await makeApiCall(
      '/api/v1/admin/analytics/user-growth',
      setUserGrowthData,
      setIsLoadingUserGrowth
    );
  };

  const fetchTeacherPerformance = async () => {
    await makeApiCall(
      '/api/v1/admin/analytics/teacher-performance',
      setTeacherPerformanceData
    );
  };

  const fetchBookingsOverview = async () => {
    await makeApiCall(
      '/api/v1/admin/analytics/bookings',
      setBookingsData
    );
  };

  const refreshAllData = async () => {
    console.log('🔄 Refreshing all dashboard data...', new Date().toLocaleTimeString());
    try {
      setIsLoadingStats(true);
      setIsLoadingUserGrowth(true);
      setError(null);
      
      await Promise.all([
        fetchOverviewData(),
        fetchUserGrowth(),
        fetchTeacherPerformance(),
        fetchBookingsOverview()
      ]);
      console.log('✅ All data refreshed successfully!');
    } catch (error) {
      console.error('❌ Error refreshing data:', error);
    } finally {
      setIsLoadingStats(false);
      setIsLoadingUserGrowth(false);
    }
  };

  // Handle login redirect for authentication errors
  const handleLoginRedirect = () => {
    window.location.href = '/login';
  };

  // Effect to find the working API URL on mount
  useEffect(() => {
    let isCancelled = false;

    const initializeApiCheck = async () => {
      isMountedRef.current = true;
      
      console.log('🚀 Dashboard mounted - initiating API connection check...');
      
      // Find working API first to set currentApiUrl state
      await findWorkingApi(); 
      
      console.log(`⏰ API check finished. Current API set to: ${currentApiUrl || 'None'}`);
    };

    initializeApiCheck();

    return () => {
      isCancelled = true;
      isMountedRef.current = false;
    };
  }, []);

  // Effect to fetch all data when currentApiUrl is established
  useEffect(() => {
    if (!isMountedRef.current) {
      return;
    }
    
    if (currentApiUrl) {
        console.log(`🌐 API URL confirmed: ${currentApiUrl}. Fetching all initial data.`);
        
        const fetchData = async () => {
            setIsLoadingStats(true);
            setIsLoadingUserGrowth(true);
            
            await Promise.all([
                fetchOverviewData(),
                fetchUserGrowth(),
                fetchTeacherPerformance(),
                fetchBookingsOverview()
            ]).then(() => {
                if (!isMountedRef.current) return;
                setIsLoaded(true);
                console.log('✅ All initial data loaded successfully via URL dependency!');
            }).catch((error) => {
                console.error('❌ Error loading initial data:', error);
                if (!isMountedRef.current) return;
                setIsLoaded(true);
            }).finally(() => {
                setIsLoadingStats(false);
                setIsLoadingUserGrowth(false);
            });
        };

        fetchData();
    }
  }, [currentApiUrl]);

  // Tab visibility effect - refresh when tab becomes visible
  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible' && isMountedRef.current) {
        console.log('👁️ Tab became visible - refreshing data...');
        refreshAllData();
      }
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  // StatCard Component
  const StatCard = ({ stat, index }) => (
    <div className={`stat-card anim-fade-in-up ${isLoaded ? `visible delay-${index}` : ''}`}>
      <div className="stat-card-header">
        <div className={`stat-icon-wrapper ${stat.color}`}>
          <stat.icon size={24} />
        </div>
        <div className="stat-card-content">
          <div className="stat-value">{stat.value}</div>
          <div className="stat-title">{stat.title}</div>
          <div className="stat-description">{stat.description}</div>
        </div>
      </div>
      <div className="stat-card-footer">
        <span className="stat-trend">
          <TrendingUp size={16} /> {stat.trend}
        </span>
      </div>
    </div>
  );

  // SimpleBarChart Component
  const SimpleBarChart = ({ data, title, color = "blue" }) => {
    if (!data || data.length === 0) {
      return (
        <div className="chart-card">
          <h3 className="chart-title">{title}</h3>
          <div className="no-data-chart">No data available</div>
        </div>
      );
    }

    const maxValue = Math.max(...data.map(item => item.users || item.bookings || 0));

    return (
      <div className="chart-card">
        <h3 className="chart-title">{title}</h3>
        <div className="simple-chart-area">
          <div className="chart-bars">
            {data.map((item, index) => (
              <div key={index} className="bar-column">
                <div
                  className={`bar-fill ${color}`}
                  style={{
                    height: `${((item.users || item.bookings || 0) / maxValue) * 80}%`,
                    transitionDelay: `${index * 100}ms`
                  }}
                ></div>
                <div className="bar-label">{item.users || item.bookings || 0}</div>
                <div className="bar-axis-label">
                  {formatMonth(item._id)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  // Check if user is authenticated
  const isAuthenticated = () => {
    return !!getAuthToken();
  };

  // Show authentication error
  if (error && error.includes('Authentication') && !isAuthenticated()) {
    return (
      <div className="container-fluid pt-5">
        <div className="d-flex align-items-center justify-content-center" style={{ minHeight: '80vh' }}>
          <div className="text-center">
            <div className="alert alert-warning" role="alert">
              <h4 className="alert-heading">Authentication Required</h4>
              <p className="mb-3">{error}</p>
              <button 
                className="btn btn-primary"
                onClick={handleLoginRedirect}
              >
                Go to Login
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container-fluid pt-5">
      <div className="dashboard-body">
        <div className="dashboard-container">
          <header className="dashboard-header">
            <div className="header-content">
              <h1 style={{ color:"#5D0193" }}>Find Teacher Admin Dashboard</h1>
              <p className="text-dark">Real-time insights and performance metrics</p>
              
              {/* Error Banner */}
              {error && (
                <div className="alert alert-warning mt-2 d-flex align-items-center justify-content-between">
                  <div>
                    <strong>Note:</strong> {error}
                  </div>
                  <button 
                    className="btn btn-sm btn-outline-warning"
                    onClick={refreshAllData}
                  >
                    Retry
                  </button>
                </div>
              )}
            </div>
            
            <div className="header-actions">
              <span className="badge bg-success me-2 d-flex align-items-center">
                <TrendingUp className="w-3 h-3 me-1" />
                {isAuthenticated() ? 'Authenticated' : 'Not Authenticated'}
              </span>
              <button style={{ backgroundColor:"#5D0193" }}
                className="refresh-all-btn"
                onClick={refreshAllData}
                disabled={isLoadingStats || isLoadingUserGrowth}
              >
                <RefreshCw size={16} className={isLoadingStats ? 'spinning' : ''} />
                Refresh All Data
              </button>
            </div>
          </header>

          <main>
            {/* Stats Overview Section */}
            <section className="dashboard-section">
              <div className="section-header">
                <div className="section-title" style={{ color:"#5D0193" }}>Platform Overview</div>
                <button 
                  className="refresh-btn"
                  onClick={fetchOverviewData}
                  disabled={isLoadingStats}
                >
                  {isLoadingStats ? <RefreshCw size={14} className="spinning" /> : <RefreshCw size={14} />}
                  {isLoadingStats ? 'Refreshing...' : 'Refresh'}
                </button>
              </div>
              
              <div className="stats-grid">
                {isLoadingStats ? (
                  <div className="loading-stats">
                    <div className="loading-spinner"></div>
                    Loading statistics...
                  </div>
                ) : dashboardStats.length > 0 ? (
                  dashboardStats.map((stat, index) => (
                    <StatCard key={index} stat={stat} index={index} />
                  ))
                ) : (
                  <div className="no-stats">No dashboard statistics available.</div>
                )}
              </div>
            </section>

            {/* User Growth Section */}
            <section className="dashboard-section">
              <div className="section-header">
                <div className="section-title" style={{ color:"#5D0193" }}>User Growth Analytics</div>
                <button 
                  className="refresh-btn"
                  onClick={fetchUserGrowth}
                  disabled={isLoadingUserGrowth}
                >
                  {isLoadingUserGrowth ? <RefreshCw size={14} className="spinning" /> : <RefreshCw size={14} />}
                  {isLoadingUserGrowth ? 'Refreshing...' : 'Refresh'}
                </button>
              </div>
              
              <div className="charts-row">
                <div className="chart-container">
                  <SimpleBarChart
                    data={userGrowthData}
                    title="Monthly User Growth"
                    color="blue"
                  />
                </div>
                <div className="data-table-container">
                  <h4 style={{ color:"#5D0193" }}>User Growth Data</h4>
                  {isLoadingUserGrowth ? (
                    <div style={{ color:"#5D0193" }} className="loading-data">Loading user growth data...</div>
                  ) : userGrowthData && userGrowthData.length > 0 ? (
                    <div className="table-wrapper">
                      <table className="data-table">
                        <thead>
                          <tr>
                            <th className="text-white" style={{ backgroundColor:"#5D0193" }}>Month</th>
                            <th className="text-white" style={{ backgroundColor:"#5D0193" }}>New Users</th>
                            <th className="text-white" style={{ backgroundColor:"#5D0193" }}>Growth Rate</th>
                          </tr>
                        </thead>
                        <tbody>
                          {userGrowthData.map((item, index) => (
                            <tr key={index}>
                              <td className="month-cell">{formatMonth(item._id)}</td>
                              <td className="value-cell">{item.users}</td>
                              <td className="growth-cell">
                                {index > 0 && userGrowthData[index-1].users > 0 ? 
                                  `${(((item.users - userGrowthData[index-1].users) / userGrowthData[index-1].users) * 100).toFixed(1)}%` 
                                  : 'N/A'
                                }
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <div className="no-data" style={{ color:"#5D0193" }}>No user growth data available.</div>
                  )}
                </div>
              </div>
            </section>

            {/* Teacher Performance Section */}
            <section className="dashboard-section">
              <div className="section-header">
                <div className="section-title" style={{ color:"#5D0193" }}>Top Performing Teachers</div>
                <button 
                  className="refresh-btn"
                  onClick={fetchTeacherPerformance}
                >
                  <RefreshCw size={14} />
                  Refresh
                </button>
              </div>
              
              {teacherPerformanceData && teacherPerformanceData.length > 0 ? (
                <div className="table-wrapper">
                  <table className="data-table performance-table">
                    <thead>
                      <tr>
                        <th className="text-white" style={{ backgroundColor:"#5D0193" }}>Teacher Name</th>
                        <th className="text-white" style={{ backgroundColor:"#5D0193" }}>Total Bookings</th>
                        <th className="text-white" style={{ backgroundColor:"#5D0193" }}>Revenue</th>
                      </tr>
                    </thead>
                    <tbody>
                      {teacherPerformanceData.map((teacher, index) => (
                        <tr key={index}>
                          <td className="name-cell">{teacher.teacherName}</td>
                          <td className="value-cell">{teacher.totalBookings}</td>
                          <td className="revenue-cell">${teacher.revenue?.toLocaleString() || '0'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="no-data">No teacher performance data available.</div>
              )}
            </section>

            {/* Bookings Overview Section */}
            <section className="dashboard-section">
              <div className="section-header">
                <div className="section-title" style={{ color:"#5D0193" }}>Recent Bookings</div>
                <button 
                  className="refresh-btn"
                  onClick={fetchBookingsOverview}
                >
                  <RefreshCw size={14} />
                  Refresh
                </button>
              </div>
              
              <div className="charts-row">
                <div className="chart-container">
                  <SimpleBarChart
                    data={bookingsData}
                    title="Daily Bookings"
                    color="green"
                  />
                </div>
                <div className="data-table-container">
                  <h4 style={{ color:"#5D0193" }}>Booking Details</h4>
                  {bookingsData && bookingsData.length > 0 ? (
                    <div className="table-wrapper">
                      <table className="data-table">
                        <thead>
                          <tr>
                            <th className="text-white" style={{ backgroundColor:"#5D0193" }}>Date</th>
                            <th className="text-white" style={{ backgroundColor:"#5D0193" }}>Bookings</th>
                          </tr>
                        </thead>
                        <tbody>
                          {bookingsData.slice(-7).map((item, index) => (
                            <tr key={index}>
                              <td className="date-cell">{item._id}</td>
                              <td className="value-cell">{item.bookings}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : (
                    <div className="no-data" style={{ color:"#5D0193" }}>No bookings data available.</div>
                  )}
                </div>
              </div>
            </section>
          </main>
        </div>
      </div>
    </div>
  );
};

export default DeshbordOverview;