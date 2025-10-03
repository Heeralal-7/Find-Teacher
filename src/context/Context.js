import React, { createContext, useState, } from "react";
import axios from "axios";

export const MyContext = createContext();
const URL = process.env.REACT_APP_API_URL;
const token = localStorage.getItem("admintoken");

const Context = ({ children }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const valData = {
    loading,
    error,
  
  };
  
  return <MyContext.Provider value={valData}>{children}</MyContext.Provider>;
};

export default Context;