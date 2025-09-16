import React, { useState, useEffect, useContext,useMemo } from 'react';
import { TrendingUp, Users, Home, DollarSign, Calendar, X, MapPin, IndianRupee, Home as HomeIcon, Bed, Bath, Wrench } from 'lucide-react';
import '../../Assets/Css/DeshbordOverview.css';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { MyContext } from '../../../context/Context';
import axios from 'axios';
import { motion } from "framer-motion"

const DashboardOverview = () => {
    const [isLoaded, setIsLoaded] = useState(false);
     const [loading, setLoading] = useState(false);
  
   const {getUserStats,userPropertyStats,latestProperties, fetchLatestProperties} = useContext(MyContext)
    useEffect(() => {
        AOS.init({
            duration: 800,
            once: true
        });
        
        const timer = setTimeout(() => {
            setIsLoaded(true);
        }, 100);
        return () => clearTimeout(timer);
    }, []);

 useEffect(() => {
    const load = async () => {
      setLoading(true);
      await fetchLatestProperties();
      setLoading(false);
    };
    load();
  }, []);

const URL = process.env.REACT_APP_API_URL;
// const ImageUrl = process.env.REACT_APP_API_URL

 const propertiesData = useMemo(() => {
    if (!userPropertyStats) return [];

    return userPropertyStats.monthlyData.map(item => {
      const monthNames = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
      const monthName = monthNames[item.month - 1];
      return {
        month: `${monthName} ${item.year}`,
        shortMonth: `${monthName}\n${String(item.year).slice(2)}`,
        properties: item.totalProperties,
        users: item.totalUsers
      };
    });
  }, [userPropertyStats]);

    const totalProperties = propertiesData.reduce((sum, item) => sum + item.properties, 0);
    
    // Sample data for Properties
    const totalUsers = getUserStats.reduce((sum, item) => sum + item.totalUsers, 0);
    // Sample data for line charts
  
const maxProperties = Math.max(...propertiesData.map(item => item.properties));
    const maxUsers = Math.max(...propertiesData.map(item => item.users));
   
const getBarHeight = (value, maxValue, maxHeight) => {
  if (maxValue === 0) return 0;
  return (value / maxValue) * maxHeight;
};

const VerticalBarChart = ({ data, title, dataKey, icon: Icon, gradientFrom, gradientTo }) => {
  const maxValue = Math.max(...data.map(item => item[dataKey]));
  const [animationTriggered, setAnimationTriggered] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [hoverIndex, setHoverIndex] = useState(null);

  useEffect(() => {
    setTimeout(() => {
      setAnimationTriggered(true);
      setIsLoaded(true);
    }, 300);
  }, []);

  return (
    <div
      className="vertical-bar-chart"
      style={{
        transform: `translateX(${isLoaded ? "0" : dataKey === "properties" ? "-50px" : "50px"})`,
        opacity: isLoaded ? 1 : 0,
      }}
    >
      {/* Chart Header */}
      <div className="chart-header">
        <div className="icon-container" style={{ backgroundColor: "#1D7BA9" }}>
          <Icon className="chart-icon" />
        </div>
        <h3 className="chart-title">{title}</h3>
      </div>

      {/* Chart Content */}
      <div className="chart-content">
        {/* Y Axis */}
        <div className="y-axis">
          {[0, 1, 2, 3, 4, 5].map(i => (
            <div key={i} className="y-axis-label">
              {Math.round((5 - i) * maxValue / 5)}
            </div>
          ))}
        </div>

        {/* Bars */}
        <div className="bars-container">
          {data.map((item, index) => {
            const barHeight = getBarHeight(item[dataKey], maxValue, 240);
            return (
              <div key={index} className="bar-wrapper">
                <div className="bar-column">
                  {/* Bar */}
                  <div
                    className={`bar ${dataKey}-bar ${animationTriggered ? "animate-grow-up" : ""}`}
                    style={{
                      height: `${barHeight}px`,
                      background: `linear-gradient(to top, ${gradientFrom}, ${gradientTo})`,
                      transform: animationTriggered ? "scaleY(1)" : "scaleY(0)",
                      transformOrigin: "bottom",
                      transition: `transform 0.8s cubic-bezier(0.68, -0.55, 0.27, 1.55) ${index * 0.05}s`,
                      cursor: "pointer",
                    }}
                    onMouseEnter={() => setHoverIndex(index)}
                    onMouseLeave={() => setHoverIndex(null)}
                  />
                </div>
                {/* Month Label */}
                <div className="x-axis-label">
                  {item.shortMonth}
                  {hoverIndex === index && (
                    <div style={{ fontSize: "10px", color: "#555", marginTop: "2px" }}>
                      {item[dataKey]}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Total Count */}
      <div className="total-count">
        Total: <span className="total-value">{data.reduce((sum, item) => sum + item[dataKey], 0)}</span>
      </div>
    </div>
  );
};

   
    const [selectedProperty, setSelectedProperty] = useState(null);
  const Imagepath = process.env.REACT_APP_API_URL;

const [Newuser, SetNewuser] = useState([]);

  const fetchlatestuser = async () => {
    try {
      setLoading(true);
      const res = await axios.get(`${URL}/togouser/getUserlatest`);
      if (res.data.success === 1) {
        SetNewuser(res.data.data || []); // ensure data set ho
      }
    } catch (error) {
      console.error("error aya hai", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchlatestuser();
  }, []);

    return (
      <>
        <div className="dashboard-container p-3 pe-4">
            <div 
                className="dashboard-header"
                data-aos="fade-up"
                style={{
                    transform: `translateY(${isLoaded ? '0' : '-20px'})`,
                    opacity: isLoaded ? 1 : 0,
                }}
            >
                <h2 className='pt-5 ' style={{color:"#1D7BA9 "}}>Dashboard Analytics</h2>
                <p className='' style={{color:"#1D7BA9 "}}>Real-time insights and performance metrics</p>
            </div>

  <div className="container-fluid mb-6">
  <div className="row justify-content-center">
    {[
      { title: 'Total Properties', value: totalProperties, icon: Home, color: 'from-blue-500 to-cyan-500', trend: '+2.5%' },
      { title: 'Total Users', value: totalUsers, icon: Users, color: 'from-purple-500 to-pink-500', trend: '+12.3%' },
    ].map((card, index) => (
      <div 
        key={card.title}
        className="col-md-6 mb-4"
      >
        <div 
          className="summary-card h-100"
          data-aos="fade-up"
          data-aos-delay={index * 100}
          style={{
            transform: `translateY(${isLoaded ? '0' : '20px'})`,
            opacity: isLoaded ? 1 : 0,
          }}
        >
          <div className="card-content">
            <p className="card-title">{card.title}</p>
            <p className="card-value">{card.value}</p>
            <div className="trend-indicator">
              <TrendingUp className="trend-icon" />
              <span className="trend-value">{card.trend}</span>
            </div>
          </div>
          <div className="card-icon-container" style={{ backgroundColor: '#1D7BA9' }}>
            <card.icon className="card-icon" />
          </div>
        </div>
      </div>
    ))}
  </div>
</div>

    
         <div className="charts-grid">
      <div data-aos="fade-up" data-aos-delay="300">
        <VerticalBarChart
          data={propertiesData}
          title="Properties Overview"
          dataKey="properties"
          icon={Home}
          gradientFrom="#3b82f6"
          gradientTo="#06b6d4"
        />
      </div>

      <div data-aos="fade-up" data-aos-delay="300">
        <VerticalBarChart
          data={propertiesData}
          title="Users Overview"
          dataKey="users"
          icon={Users}
          gradientFrom="#8b5cf6"
          gradientTo="#ec4899"
        />
      </div>
          </div>   
        </div>

<div  className="dashboard-container p-3 pe-4 fw-bold " data-aos="fade-up">
  <div className="row justify-content-center">
    <div className="col-lg-8">
      <div  className="p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-indigo-600 drop-shadow-lg">
            ✨ Latest Registered Users
          </h2>
          <button
            onClick={fetchlatestuser}
            className="px-5 py-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-black font-bold rounded-full shadow-md hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-300"
          >
            🔄 Refresh
          </button>
        </div>

        {loading ? (
          <p className="text-center text-gray-500 animate-pulse">Loading users...</p>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="overflow-hidden rounded-2xl shadow-2xl backdrop-blur-xl bg-white/70 border border-white/40"
          >
            <table className="w-full border-collapse text-center">
              <thead>
                <tr className="bg-gradient-to-r from-indigo-500 to-purple-600 text-black text-lg">
                  <th className="p-4 text-center">👤 Name</th>
                  <th className="p-4 text-center">📧 Email</th>
                  <th className="p-4 text-center">📍 Address</th>
                </tr>
              </thead>
              <motion.tbody
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: {},
                  visible: {
                    transition: { staggerChildren: 0.15 },
                  },
                }}
              >
                {Newuser.map((user, idx) => (
                  <motion.tr
                    key={idx}
                    variants={{
                      hidden: { opacity: 0, y: 20 },
                      visible: { opacity: 1, y: 0 },
                    }}
                    whileHover={{
                      scale: 1.02,
                      backgroundColor: "rgba(229, 231, 235, 0.6)", 
                      transition: { duration: 0.3 },
                    }}
                    className="cursor-pointer border-b border-gray-200/40 last:border-none"
                  >
                    <td className="p-4 font-semibold text-gray-800 flex items-center gap-2 justify-center">
                      <span className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-400 to-indigo-500 flex items-center justify-center text-white font-bold shadow-md">
                        {user.name?.[0]?.toUpperCase()}
                      </span>
                      {user.name}
                    </td>
                    <td className="p-4 text-gray-700 text-center">{user.email}</td>
                    <td className="p-4 text-gray-600 italic text-center">
                      {user.Address || "—"}
                    </td>
                  </motion.tr>
                ))}
              </motion.tbody>
            </table>
          </motion.div>
        )}
      </div>
    </div>
  </div>
</div>

   <div className="dashboard-container fw-bold p-3 pe-4"  data-aos="fade-up">
  <div className="row justify-content-center">
    <div className="col-lg-8"> {/* Center me laya */}
      <div className="p-6">
        <h2 className="text-2xl font-bold text-green-600 mb-4 text-center">
          🏡 Latest Properties
        </h2>

        {/* Table */}
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gradient-to-r from-green-500 to-emerald-600 text-black text-lg">
              <th className="p-3 text-left">📷 Photo</th>
              <th className="p-3 text-left">📂 Category</th>
              <th className="p-3 text-left">📍 Location</th>
              <th className="p-3 text-left">💰 Price</th>
              <th className="p-3 text-left">🔎 Action</th>
            </tr>
          </thead>
          <tbody>
            {latestProperties.map((prop, idx) => (
              <tr
                key={idx}
                className="border-b border-gray-200 hover:bg-gray-50 transition"
              >
                <td className="p-3">
                  {prop.Photo?.[0] ? (
                    <img
                      style={{ width: "150px", height: "150px" }}
                      src={`${Imagepath}${prop.Photo[0]}`}
                      alt="property"
                      className="object-cover rounded-md shadow"
                    />
                  ) : (
                    <span className="text-gray-400">No Image</span>
                  )}
                </td>
                <td className="p-3">{prop.category}</td>
                <td className="p-3">{prop.location}</td>
                <td className="p-3 text-green-600 font-semibold">
                  ₹ {prop.ExpectedPrice?.toLocaleString()}
                </td>
                <td className="p-3">
                  <button
                    onClick={() => setSelectedProperty(prop)}
                    className="view-btn"
                  >
                    👁 View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Enhanced Modal */}
        {selectedProperty && (
          <div className="modal-overlay" onClick={() => setSelectedProperty(null)}>
            <div className="modal-container" onClick={(e) => e.stopPropagation()}>
              {/* Modal Header */}
              <div className="modal-header">
                <h3 className="modal-title">
                  🏡 {selectedProperty.category} Details
                </h3>
                <button
                  className="modal-close-btn"
                  onClick={() => setSelectedProperty(null)}
                >
                  <X size={20} />
                </button>
              </div>

              {/* Modal Body */}
              <div className="modal-body">
                {/* Property Image */}
                <div className="modal-image-container">
                  {selectedProperty.Photo?.[0] ? (
                    <img
                      src={`${Imagepath}${selectedProperty.Photo[0]}`}
                      alt="property"
                      className="modal-property-image"
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full bg-gray-200 text-gray-500">
                      <HomeIcon size={48} />
                      <span className="ml-3 text-lg">No Image Available</span>
                    </div>
                  )}
                  <div className="modal-image-overlay"></div>
                </div>

                {/* Property Details */}
                <div className="modal-details">
                  <div className="property-details-grid">
                    <div className="detail-item">
                      <div className="detail-label">
                        <MapPin size={16} />
                        Location
                      </div>
                      <div className="detail-value">
                        {selectedProperty.location}, {selectedProperty.city}
                      </div>
                    </div>

                    <div className="detail-item">
                      <div className="detail-label">
                        <IndianRupee size={16} />
                        Expected Price
                      </div>
                      <div className="detail-value price-value">
                        ₹ {selectedProperty.ExpectedPrice?.toLocaleString()}
                      </div>
                    </div>

                    <div className="detail-item">
                      <div className="detail-label">
                        <Wrench size={16} />
                        Maintenance
                      </div>
                      <div className="detail-value">
                        ₹ {selectedProperty.MaintenanceCharges?.toLocaleString() || 'N/A'}
                      </div>
                    </div>

                    <div className="detail-item">
                      <div className="detail-label">
                        <HomeIcon size={16} />
                        Total Rooms
                      </div>
                      <div className="detail-value">
                        {selectedProperty.numberOfRoom || 'N/A'}
                      </div>
                    </div>

                    <div className="detail-item">
                      <div className="detail-label">
                        <Bed size={16} />
                        Bedrooms
                      </div>
                      <div className="detail-value">
                        {selectedProperty.NumberOfBedroom || 'N/A'}
                      </div>
                    </div>

                    <div className="detail-item">
                      <div className="detail-label">
                        <Bath size={16} />
                        Bathrooms
                      </div>
                      <div className="detail-value">
                        {selectedProperty.Numberofbathrooms || 'N/A'}
                      </div>
                    </div>
                  </div>

                  {/* Address Section */}
                  <div className="address-section">
                    <div className="address-label">
                      <MapPin size={16} />
                      Complete Address
                    </div>
                    <div className="address-value">
                      {selectedProperty.Address || 'Address not provided'}
                    </div>
                  </div>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="modal-footer">
                <button
                  className="modal-btn modal-btn-secondary"
                  onClick={() => setSelectedProperty(null)}
                >
                  <X size={16} />
                  Close
                </button>
                {/* <button
                  className="modal-btn modal-btn-primary"
                  onClick={() => {
                    // Add any additional action here (like contact owner)
                    console.log('Contact owner for property:', selectedProperty);
                  }}
                >
                  <Users size={16} />
                  Contact Owner
                </button> */}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  </div>
</div>

</>
    );
};

export default DashboardOverview;