import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  TrendingUp,
  Users,
  GraduationCap,
  DollarSign,
  BookOpen,
  Calendar,
  UserPlus,
  RefreshCw,
  AlertCircle,
  Wifi,
  WifiOff
} from "lucide-react";
import "../../../Admin/Assets/Css/DeshbordOverview.css";

// Multiple API URL options
const API_URLS = {
  local: "http://localhost:3000",
  ngrok: "https://83c45b8d43d1.ngrok-free.app",
  proxy: "/api" // Using proxy in package.json
};

const DeshbordOverview = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [isLoadingStats, setIsLoadingStats] = useState(true);
  const [isLoadingUserGrowth, setIsLoadingUserGrowth] = useState(false);
  const [currentApiUrl, setCurrentApiUrl] = useState(API_URLS.proxy);
  const [apiStatus, setApiStatus] = useState('checking');
  
  const [dashboardStats, setDashboardStats] = useState([]);
  const [userGrowthData, setUserGrowthData] = useState([]);
  const [teacherPerformanceData, setTeacherPerformanceData] = useState([]);
  const [bookingsData, setBookingsData] = useState([]);
  const [errors, setErrors] = useState({
    overview: '',
    userGrowth: '',
    teacherPerformance: '',
    bookings: ''
  });

  // Test API connection
  const testApiConnection = async (url) => {
    try {
      console.log(`🔍 Testing API: ${url}/api/v1/admin/analytics/overview`);
      
      const response = await axios.get(`${url}/api/v1/admin/analytics/overview`, {
        timeout: 5000,
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
          'ngrok-skip-browser-warning': 'true'
        }
      });

      // Check if response is HTML (ngrok error page)
      if (typeof response.data === 'string' && response.data.includes('<!DOCTYPE html>')) {
        console.log('❌ API returned HTML instead of JSON');
        return false;
      }

      // Check if response has expected structure
      if (response.data && (response.data.success || response.data.data)) {
        console.log('✅ API connection successful');
        return true;
      }

      return false;
    } catch (error) {
      console.log(`❌ API test failed for ${url}:`, error.message);
      return false;
    }
  };

  // Find working API URL
  const findWorkingApi = async () => {
    setApiStatus('checking');
    
    // Try proxy first
    if (await testApiConnection('')) {
      setCurrentApiUrl('');
      setApiStatus('connected');
      return '';
    }
    
    // Try localhost
    if (await testApiConnection(API_URLS.local)) {
      setCurrentApiUrl(API_URLS.local);
      setApiStatus('connected');
      return API_URLS.local;
    }
    
    // Try ngrok
    if (await testApiConnection(API_URLS.ngrok)) {
      setCurrentApiUrl(API_URLS.ngrok);
      setApiStatus('connected');
      return API_URLS.ngrok;
    }
    
    setApiStatus('disconnected');
    return null;
  };

  // Enhanced API call with error handling
  const makeApiCall = async (endpoint, setData, setError, setLoading) => {
    if (setLoading) setLoading(true);
    
    const url = currentApiUrl ? `${currentApiUrl}${endpoint}` : endpoint;
    
    try {
      console.log(`🔄 Calling API: ${url}`);
      
      const response = await axios.get(url, {
        timeout: 10000,
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json',
          'ngrok-skip-browser-warning': 'true',
          'X-Requested-With': 'XMLHttpRequest'
        }
      });

      console.log(`📊 API Response for ${endpoint}:`, response.data);

      // Handle HTML response (ngrok error)
      if (typeof response.data === 'string' && response.data.includes('<!DOCTYPE html>')) {
        throw new Error('Server returned HTML instead of JSON. Check ngrok configuration.');
      }

      // Handle different response formats
      if (response.data && response.data.success) {
        // Format 1: {success: true, data: {}}
        setData(response.data.data);
        setError('');
      } else if (response.data && response.data.data) {
        // Format 2: {data: {}}
        setData(response.data.data);
        setError('');
      } else if (response.data) {
        // Format 3: Direct data
        setData(response.data);
        setError('');
      } else {
        throw new Error('Invalid response format');
      }

    } catch (error) {
      console.error(`❌ API Error for ${endpoint}:`, error);
      
      let errorMessage = 'Failed to fetch data';
      
      if (error.response) {
        // Server responded with error status
        errorMessage = `Server error: ${error.response.status}`;
      } else if (error.request) {
        // No response received
        errorMessage = 'No response from server';
      } else {
        // Other errors
        errorMessage = error.message;
      }
      
      setError(errorMessage);
      
      // Set fallback data for demo
      setData(getFallbackData(endpoint));
    } finally {
      if (setLoading) setLoading(false);
    }
  };

  // Get fallback data for demo
  const getFallbackData = (endpoint) => {
    switch (endpoint) {
      case '/api/v1/admin/analytics/overview':
        return {
          totalUsers: 165,
          totalTeachers: 45,
          totalStudents: 120,
          totalSessions: 89,
          totalRevenue: 2450
        };
      
      case '/api/v1/admin/analytics/user-growth':
        return [
          { _id: "2024-01", users: 45 },
          { _id: "2024-02", users: 78 },
          { _id: "2024-03", users: 112 },
          { _id: "2024-04", users: 156 },
          { _id: "2024-05", users: 189 },
        ];
      
      case '/api/v1/admin/analytics/teacher-performance':
        return [
          {
            teacherName: "John Smith",
            totalBookings: 45,
            revenue: 2250
          },
          {
            teacherName: "Sarah Johnson",
            totalBookings: 38,
            revenue: 1900
          },
          {
            teacherName: "Mike Davis",
            totalBookings: 32,
            revenue: 1600
          }
        ];
      
      case '/api/v1/admin/analytics/bookings':
        return [
          { _id: "2024-05-01", bookings: 12 },
          { _id: "2024-05-02", bookings: 8 },
          { _id: "2024-05-03", bookings: 15 },
          { _id: "2024-05-04", bookings: 10 },
          { _id: "2024-05-05", bookings: 18 },
        ];
      
      default:
        return null;
    }
  };

  // Fetch Overview Data
  const fetchOverviewData = async () => {
    await makeApiCall(
      '/api/v1/admin/analytics/overview',
      (data) => {
        const stats = [
          {
            title: "Total Teachers",
            value: data.totalTeachers || 0,
            icon: GraduationCap,
            trend: "+20.5%",
            color: "green",
            description: "Registered teachers"
          },
          {
            title: "Total Students",
            value: data.totalStudents || 0,
            icon: Users,
            trend: "+28.0%",
            color: "blue",
            description: "Registered students"
          },
          {
            title: "Total Users",
            value: data.totalUsers || 0,
            icon: UserPlus,
            trend: "+25.0%",
            color: "purple",
            description: "All platform users"
          },
          {
            title: "Sessions/Classes",
            value: data.totalSessions || 0,
            icon: BookOpen,
            trend: "+12.0%",
            color: "orange",
            description: "Total bookings"
          },
          {
            title: "Revenue",
            value: `$${(data.totalRevenue || 0).toLocaleString()}`,
            icon: DollarSign,
            trend: "+20.0%",
            color: "red",
            description: "Total revenue generated"
          },
        ];
        setDashboardStats(stats);
      },
      (error) => setErrors(prev => ({...prev, overview: error})),
      setIsLoadingStats
    );
  };

  // Fetch User Growth Data
  const fetchUserGrowth = async () => {
    await makeApiCall(
      '/api/v1/admin/analytics/user-growth',
      setUserGrowthData,
      (error) => setErrors(prev => ({...prev, userGrowth: error})),
      setIsLoadingUserGrowth
    );
  };

  // Fetch Teacher Performance Data
  const fetchTeacherPerformance = async () => {
    await makeApiCall(
      '/api/v1/admin/analytics/teacher-performance',
      setTeacherPerformanceData,
      (error) => setErrors(prev => ({...prev, teacherPerformance: error}))
    );
  };

  // Fetch Bookings Overview Data
  const fetchBookingsOverview = async () => {
    await makeApiCall(
      '/api/v1/admin/analytics/bookings',
      setBookingsData,
      (error) => setErrors(prev => ({...prev, bookings: error}))
    );
  };

  // Refresh All Data
  const refreshAllData = async () => {
    console.log("🔄 Refreshing all data...");
    await fetchOverviewData();
    await fetchUserGrowth();
    await fetchTeacherPerformance();
    await fetchBookingsOverview();
  };

  // Reconnect to API
  const reconnectApi = async () => {
    const workingUrl = await findWorkingApi();
    if (workingUrl !== null) {
      await refreshAllData();
    }
  };

  // Initialize component
  useEffect(() => {
    const initializeDashboard = async () => {
      console.log("🚀 Initializing dashboard...");
      await findWorkingApi();
      await refreshAllData();
      setIsLoaded(true);
    };

    initializeDashboard();
  }, []);

  // Stat Card Component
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

  // Simple Bar Chart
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
                  {item._id ? item._id.split('-').slice(1).join('-') : 'N/A'}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="container-fluid pt-5">
      <div className="dashboard-body">
        <div className="dashboard-container">
          <header className="dashboard-header">
            <div className="header-content">
              <h1>Find Teacher Admin Dashboard</h1>
              <p>Real-time insights and performance metrics</p>
              
              {/* API Status Indicator */}
              <div className={`api-status ${apiStatus}`}>
                {apiStatus === 'connected' ? <Wifi size={16} /> : <WifiOff size={16} />}
                API: {apiStatus === 'connected' ? 'Connected' : apiStatus === 'checking' ? 'Checking...' : 'Disconnected'}
                {apiStatus === 'disconnected' && (
                  <button onClick={reconnectApi} className="reconnect-btn">
                    Reconnect
                  </button>
                )}
              </div>
            </div>
            
            <div className="header-actions">
              <button 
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
            {/* Connection Debug Info */}
            <div className="debug-info">
              <div className="debug-details">
                <strong>Current API:</strong> {currentApiUrl || 'Proxy'}
                {errors.overview && <span className="error"> • Error: {errors.overview}</span>}
              </div>
            </div>

            {/* -- Stats Overview Section -- */}
            <section className="dashboard-section">
              <div className="section-header">
                <div className="section-title">Platform Overview</div>
                <button 
                  className="refresh-btn"
                  onClick={fetchOverviewData}
                  disabled={isLoadingStats}
                >
                  {isLoadingStats ? <RefreshCw size={14} className="spinning" /> : <RefreshCw size={14} />}
                  {isLoadingStats ? 'Refreshing...' : 'Refresh'}
                </button>
              </div>
              
              {errors.overview && (
                <div className="error-message">
                  <AlertCircle size={16} />
                  {errors.overview}
                </div>
              )}
              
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
                  <div className="no-stats">
                    <AlertCircle size={24} />
                    No dashboard statistics available.
                  </div>
                )}
              </div>
            </section>

            {/* -- User Growth Section -- */}
            <section className="dashboard-section">
              <div className="section-header">
                <div className="section-title">User Growth Analytics</div>
                <button 
                  className="refresh-btn"
                  onClick={fetchUserGrowth}
                  disabled={isLoadingUserGrowth}
                >
                  {isLoadingUserGrowth ? <RefreshCw size={14} className="spinning" /> : <RefreshCw size={14} />}
                  {isLoadingUserGrowth ? 'Refreshing...' : 'Refresh'}
                </button>
              </div>
              
              {errors.userGrowth && (
                <div className="error-message">
                  <AlertCircle size={16} />
                  {errors.userGrowth}
                </div>
              )}
              
              <div className="charts-row">
                <div className="chart-container">
                  <SimpleBarChart
                    data={userGrowthData}
                    title="Monthly User Growth"
                    color="blue"
                  />
                </div>
                <div className="data-table-container">
                  <h4>User Growth Data</h4>
                  {isLoadingUserGrowth ? (
                    <div className="loading-data">Loading user growth data...</div>
                  ) : userGrowthData && userGrowthData.length > 0 ? (
                    <div className="table-wrapper">
                      <table className="data-table">
                        <thead>
                          <tr>
                            <th>Month</th>
                            <th>New Users</th>
                            <th>Growth Rate</th>
                          </tr>
                        </thead>
                        <tbody>
                          {userGrowthData.map((item, index) => (
                            <tr key={index}>
                              <td className="month-cell">{item._id}</td>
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
                    <div className="no-data">No user growth data available.</div>
                  )}
                </div>
              </div>
            </section>

            {/* -- Teacher Performance Section -- */}
            <section className="dashboard-section">
              <div className="section-header">
                <div className="section-title">Top Performing Teachers</div>
                <button 
                  className="refresh-btn"
                  onClick={fetchTeacherPerformance}

                >
                  <RefreshCw size={14} />
                  Refresh
                </button>
              </div>
              
              {errors.teacherPerformance && (
                <div className="error-message">
                  <AlertCircle size={16} />
                  {errors.teacherPerformance}
                </div>
              )}
              
              {teacherPerformanceData && teacherPerformanceData.length > 0 ? (
                <div className="table-wrapper">
                  <table className="data-table performance-table">
                    <thead>
                      <tr>
                        <th>Teacher Name</th>
                        <th>Total Bookings</th>
                        <th>Revenue</th>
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

            {/* -- Bookings Overview Section -- */}
            <section className="dashboard-section">
              <div className="section-header">
                <div className="section-title">Recent Bookings</div>
                <button 
                  className="refresh-btn"
                  onClick={fetchBookingsOverview}
                >
                  <RefreshCw size={14} />
                  Refresh
                </button>
              </div>
              
              {errors.bookings && (
                <div className="error-message">
                  <AlertCircle size={16} />
                  {errors.bookings}
                </div>
              )}
              
              <div className="charts-row">
                <div className="chart-container">
                  <SimpleBarChart
                    data={bookingsData}
                    title="Daily Bookings"
                    color="green"
                  />
                </div>
                <div className="data-table-container">
                  <h4>Booking Details</h4>
                  {bookingsData && bookingsData.length > 0 ? (
                    <div className="table-wrapper">
                      <table className="data-table">
                        <thead>
                          <tr>
                            <th>Date</th>
                            <th>Bookings</th>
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
                    <div className="no-data">No bookings data available.</div>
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