import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Container } from 'react-bootstrap';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import PollDetail from './pages/PollDetail';
import Results from './pages/Results';
import Dashboard from './pages/Dashboard';
import './App.css';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    // Check if user is logged in
    const user = localStorage.getItem('user');
    if (user) {
      setIsAuthenticated(true);
      setCurrentUser(JSON.parse(user));
    }
  }, []);

  const handleLogin = (user, token) => {
    setIsAuthenticated(true);
    setCurrentUser(user);
    localStorage.setItem('user', JSON.stringify(user));
    localStorage.setItem('token', token);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setCurrentUser(null);
    localStorage.removeItem('user');
    localStorage.removeItem('token');
  };

  return (
    <Router>
      <div className="main-container">
        <Navbar 
          isAuthenticated={isAuthenticated} 
          currentUser={currentUser}
          onLogout={handleLogout}
        />
        <Container className="content">
          <Routes>
            <Route path="/" element={<Home isAuthenticated={isAuthenticated} />} />
            <Route 
              path="/login" 
              element={isAuthenticated ? <Navigate to="/" /> : <Login onLogin={handleLogin} />}
            />
            <Route 
              path="/register" 
              element={isAuthenticated ? <Navigate to="/" /> : <Register onLogin={handleLogin} />}
            />
            <Route 
              path="/poll/:id" 
              element={isAuthenticated ? <PollDetail currentUser={currentUser} /> : <Navigate to="/login" />}
            />
            <Route 
              path="/results/:id" 
              element={<Results />}
            />
            <Route 
              path="/dashboard" 
              element={isAuthenticated && currentUser?.is_admin ? <Dashboard /> : <Navigate to="/" />}
            />
          </Routes>
        </Container>
        <ToastContainer position="bottom-right" />
      </div>
    </Router>
  );
}

export default App;
