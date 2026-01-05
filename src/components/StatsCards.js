import React from 'react';
import './StatsCards.css';

function StatsCards({ stats }) {
  return (
    <div className="stats-grid">
      <div className="stat-card">
        <div className="stat-header">
          <div>
            <div className="stat-value">{stats.total}</div>
            <div className="stat-label">Total Employees</div>
          </div>
          <div className="stat-icon primary">
            <i className="fas fa-users"></i>
          </div>
        </div>
      </div>
      <div className="stat-card">
        <div className="stat-header">
          <div>
            <div className="stat-value">{stats.active}</div>
            <div className="stat-label">Active Employees</div>
          </div>
          <div className="stat-icon success">
            <i className="fas fa-user-check"></i>
          </div>
        </div>
      </div>
      <div className="stat-card">
        <div className="stat-header">
          <div>
            <div className="stat-value">{stats.inactive}</div>
            <div className="stat-label">Inactive Employees</div>
          </div>
          <div className="stat-icon danger">
            <i className="fas fa-user-times"></i>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StatsCards;
