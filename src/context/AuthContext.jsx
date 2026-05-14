import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

// For Demo Mode
const DEMO_USER = {
  _id: 'demo_admin_id',
  name: 'Artisan Admin',
  email: 'admin@hastakala.com',
  role: 'admin',
  shopName: 'Hasta-Kala Artisan Shop',
  token: 'demo_token'
};

const DEMO_CUSTOMER = {
  _id: 'demo_customer_id',
  name: 'Demo Customer',
  email: 'customer@example.com',
  role: 'customer',
  token: 'demo_token'
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('hk_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = async (email, password) => {
    // Try real API first
    try {
      const { data } = await axios.post('http://localhost:5000/api/auth/login', { email, password });
      setUser(data);
      localStorage.setItem('hk_user', JSON.stringify(data));
      return { success: true };
    } catch (error) {
      // FALLBACK TO DEMO MODE
      if (email === 'admin@hastakala.com' || email === 'admin@gmail.com') {
        setUser(DEMO_USER);
        localStorage.setItem('hk_user', JSON.stringify(DEMO_USER));
        return { success: true };
      }
      
      // Allow any customer login for demo
      const demoCustomer = {
        _id: 'demo_' + Date.now(),
        name: email.split('@')[0],
        email: email,
        role: 'customer',
        token: 'demo_token'
      };
      setUser(demoCustomer);
      localStorage.setItem('hk_user', JSON.stringify(demoCustomer));
      return { success: true };
    }
  };

  const signup = async (userData) => {
    try {
      const { data } = await axios.post('http://localhost:5000/api/auth/register', userData);
      setUser(data);
      localStorage.setItem('hk_user', JSON.stringify(data));
      return { success: true };
    } catch (error) {
      // Demo Signup
      const newUser = { 
        ...userData, 
        _id: 'user_' + Date.now().toString(), 
        role: 'customer',
        token: 'demo_token' 
      };
      setUser(newUser);
      localStorage.setItem('hk_user', JSON.stringify(newUser));
      return { success: true };
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('hk_user');
  };

  const updateUser = (updatedData) => {
    const newUser = { ...user, ...updatedData };
    setUser(newUser);
    localStorage.setItem('hk_user', JSON.stringify(newUser));
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      loading, 
      login, 
      signup, 
      logout, 
      updateUser,
      isAdmin: user?.role === 'admin',
      isAuthenticated: !!user 
    }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
