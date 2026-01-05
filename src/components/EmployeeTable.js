import React from 'react';
import './EmployeeTable.css';

function EmployeeTable({ employees, onEdit, onDelete, onToggleStatus }) {
  const calculateAge = (dob) => {
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  const handlePrintEmployee = (employee) => {
    const printWindow = window.open('', '', 'width=800,height=600');
    printWindow.document.write(`
      <html>
      <head>
        <title>Employee Details - ${employee.fullName}</title>
        <style>
          body { font-family: Arial, sans-serif; padding: 40px; }
          h1 { color: #333; }
          .detail { margin: 15px 0; }
          .label { font-weight: bold; color: #666; }
        </style>
      </head>
      <body>
        <h1>Employee Details</h1>
        <div class="detail"><span class="label">ID:</span> #${employee.id.toString().padStart(3, '0')}</div>
        <div class="detail"><span class="label">Full Name:</span> ${employee.fullName}</div>
        <div class="detail"><span class="label">Gender:</span> ${employee.gender}</div>
        <div class="detail"><span class="label">Date of Birth:</span> ${new Date(employee.dob).toLocaleDateString()}</div>
        <div class="detail"><span class="label">State:</span> ${employee.state}</div>
        <div class="detail"><span class="label">Status:</span> ${employee.isActive ? 'Active' : 'Inactive'}</div>
      </body>
      </html>
    `);
    printWindow.document.close();
    printWindow.print();
  };

  if (employees.length === 0) {
    return (
      <div className="table-container">
        <div className="empty-state">
          <div className="empty-icon">
            <i className="fas fa-users-slash"></i>
          </div>
          <h3>No Employees Found</h3>
          <p>Try adjusting your search or filters, or add a new employee.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="table-container">
      <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Employee</th>
            <th>Gender</th>
            <th>Date of Birth</th>
            <th>State</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {employees.map(employee => (
            <tr key={employee.id}>
              <td>#{employee.id.toString().padStart(3, '0')}</td>
              <td>
                <div className="employee-profile">
                  {employee.profileImage ? (
                    <img 
                      src={employee.profileImage} 
                      alt={employee.fullName}
                      className="employee-avatar"
                    />
                  ) : (
                    <div className="employee-avatar-placeholder">
                      {employee.fullName.charAt(0)}
                    </div>
                  )}
                  <span>{employee.fullName}</span>
                </div>
              </td>
              <td>{employee.gender}</td>
              <td>
                {new Date(employee.dob).toLocaleDateString('en-US', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric'
                })}
                <span style={{color: 'var(--text-muted)', fontSize: '0.85rem', marginLeft: '8px'}}>
                  ({calculateAge(employee.dob)} years)
                </span>
              </td>
              <td>{employee.state}</td>
              <td>
                <div 
                  className={`toggle-switch ${employee.isActive ? 'active' : ''}`}
                  onClick={() => onToggleStatus(employee.id)}
                ></div>
              </td>
              <td>
                <div className="action-buttons">
                  <button 
                    className="btn-icon edit"
                    onClick={() => onEdit(employee)}
                    title="Edit"
                  >
                    <i className="fas fa-edit"></i>
                  </button>
                  <button 
                    className="btn-icon delete"
                    onClick={() => onDelete(employee)}
                    title="Delete"
                  >
                    <i className="fas fa-trash"></i>
                  </button>
                  <button 
                    className="btn-icon print"
                    onClick={() => handlePrintEmployee(employee)}
                    title="Print"
                  >
                    <i className="fas fa-print"></i>
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default EmployeeTable;
