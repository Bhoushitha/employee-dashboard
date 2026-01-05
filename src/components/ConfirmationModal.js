import React from 'react';
import './ConfirmationModal.css';

function ConfirmationModal({ employee, onConfirm, onCancel }) {
  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal confirmation-modal" onClick={(e) => e.stopPropagation()}>
        <div className="confirmation-icon">
          <i className="fas fa-exclamation-triangle"></i>
        </div>
        <h2 style={{marginBottom: '15px', fontFamily: 'Syne', fontSize: '1.5rem'}}>
          Delete Employee?
        </h2>
        <p style={{color: 'var(--text-muted)', marginBottom: '30px'}}>
          Are you sure you want to delete <strong style={{color: 'var(--text)'}}>{employee.fullName}</strong>? 
          This action cannot be undone.
        </p>
        <div className="modal-footer" style={{justifyContent: 'center'}}>
          <button className="btn btn-secondary" onClick={onCancel}>
            Cancel
          </button>
          <button className="btn btn-danger" onClick={onConfirm}>
            <i className="fas fa-trash"></i>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmationModal;
