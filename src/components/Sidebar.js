import React from 'react';
import './Sidebar.css';

function Sidebar({ onLogout }) {
  return (
    <div className="sidebar">
      <div className="logo">EmpDash</div>
      <nav className="nav-menu">
        <div className="nav-item active">
          <i className="fas fa-th-large"></i>
          Dashboard
        </div>
        <div className="nav-item">
          <i className="fas fa-users"></i>
          Employees
        </div>
        <div className="nav-item">
          <i className="fas fa-chart-bar"></i>
          Analytics
        </div>
        <div className="nav-item">
          <i className="fas fa-cog"></i>
          Settings
        </div>
      </nav>
      <div className="user-profile">
        <div className="user-avatar">A</div>
        <div className="user-info">
          <h4>Admin User</h4>
          <p>Administrator</p>
        </div>
        <button 
          className="btn-icon delete" 
          onClick={onLogout}
          style={{marginLeft: 'auto'}}
          title="Logout"
        >
          <i className="fas fa-sign-out-alt"></i>
        </button>
      </div>
    </div>
  );
}

export default Sidebar;
