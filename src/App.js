import React, { useState } from 'react';
import './App.css';
import LoginPage from './components/LoginPage';
import Dashboard from './components/Dashboard';
import { StorageHelper } from './utils/storage';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(StorageHelper.isLoggedIn());

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = () => {
    StorageHelper.logout();
    setIsAuthenticated(false);
  };

  return (
    <div className="app-container">
      {isAuthenticated ? (
        <Dashboard onLogout={handleLogout} />
      ) : (
        <LoginPage onLogin={handleLogin} />
      )}
    </div>
  );
}

export default App;
