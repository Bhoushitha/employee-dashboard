import React, { useState, useEffect } from 'react';
import { StorageHelper } from '../utils/storage';
import Sidebar from './Sidebar';
import StatsCards from './StatsCards';
import EmployeeTable from './EmployeeTable';
import EmployeeModal from './EmployeeModal';
import ConfirmationModal from './ConfirmationModal';
import './Dashboard.css';

function Dashboard({ onLogout }) {
  const [employees, setEmployees] = useState(StorageHelper.getEmployees());
  const [filteredEmployees, setFilteredEmployees] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [genderFilter, setGenderFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [deleteConfirmation, setDeleteConfirmation] = useState(null);

  useEffect(() => {
    applyFilters();
  }, [employees, searchTerm, genderFilter, statusFilter]);

  const applyFilters = () => {
    let filtered = [...employees];

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(emp => 
        emp.fullName.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Gender filter
    if (genderFilter !== 'all') {
      filtered = filtered.filter(emp => emp.gender === genderFilter);
    }

    // Status filter
    if (statusFilter !== 'all') {
      const isActive = statusFilter === 'active';
      filtered = filtered.filter(emp => emp.isActive === isActive);
    }

    setFilteredEmployees(filtered);
  };

  const handleAddEmployee = () => {
    setEditingEmployee(null);
    setShowModal(true);
  };

  const handleEditEmployee = (employee) => {
    setEditingEmployee(employee);
    setShowModal(true);
  };

  const handleDeleteEmployee = (employee) => {
    setDeleteConfirmation(employee);
  };

  const confirmDelete = () => {
    const updated = employees.filter(emp => emp.id !== deleteConfirmation.id);
    setEmployees(updated);
    StorageHelper.saveEmployees(updated);
    setDeleteConfirmation(null);
  };

  const handleSaveEmployee = (employeeData) => {
    let updated;
    if (editingEmployee) {
      updated = employees.map(emp => 
        emp.id === editingEmployee.id ? { ...employeeData, id: editingEmployee.id } : emp
      );
    } else {
      const newEmployee = {
        ...employeeData,
        id: Math.max(...employees.map(e => e.id), 0) + 1
      };
      updated = [...employees, newEmployee];
    }
    setEmployees(updated);
    StorageHelper.saveEmployees(updated);
    setShowModal(false);
  };

  const handleToggleStatus = (id) => {
    const updated = employees.map(emp => 
      emp.id === id ? { ...emp, isActive: !emp.isActive } : emp
    );
    setEmployees(updated);
    StorageHelper.saveEmployees(updated);
  };

  const handlePrint = () => {
    window.print();
  };

  const stats = {
    total: employees.length,
    active: employees.filter(e => e.isActive).length,
    inactive: employees.filter(e => !e.isActive).length
  };

  return (
    <div className="dashboard-container">
      <Sidebar onLogout={onLogout} />
      <div className="main-content">
        <div className="header">
          <h1>Dashboard</h1>
          <div className="header-actions">
            <button className="btn btn-secondary" onClick={handlePrint}>
              <i className="fas fa-print"></i> Print
            </button>
            <button className="btn btn-success" onClick={handleAddEmployee}>
              <i className="fas fa-plus"></i> Add Employee
            </button>
          </div>
        </div>

        <StatsCards stats={stats} />

        <div className="controls-bar">
          <div className="controls-row">
            <div className="search-box">
              <i className="fas fa-search"></i>
              <input
                type="text"
                placeholder="Search employees by name..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="filter-group">
              <select 
                className="filter-select"
                value={genderFilter}
                onChange={(e) => setGenderFilter(e.target.value)}
              >
                <option value="all">All Genders</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
              <select 
                className="filter-select"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            </div>
          </div>
        </div>

        <EmployeeTable
          employees={filteredEmployees}
          onEdit={handleEditEmployee}
          onDelete={handleDeleteEmployee}
          onToggleStatus={handleToggleStatus}
        />

        {showModal && (
          <EmployeeModal
            employee={editingEmployee}
            onSave={handleSaveEmployee}
            onClose={() => setShowModal(false)}
          />
        )}

        {deleteConfirmation && (
          <ConfirmationModal
            employee={deleteConfirmation}
            onConfirm={confirmDelete}
            onCancel={() => setDeleteConfirmation(null)}
          />
        )}
      </div>
    </div>
  );
}

export default Dashboard;
