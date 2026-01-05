import React, { useState } from 'react';
import { STATES } from '../utils/storage';
import './EmployeeModal.css';

function EmployeeModal({ employee, onSave, onClose }) {
  const [formData, setFormData] = useState({
    fullName: employee?.fullName || '',
    gender: employee?.gender || '',
    dob: employee?.dob || '',
    state: employee?.state || '',
    profileImage: employee?.profileImage || null,
    isActive: employee?.isActive ?? true
  });
  const [errors, setErrors] = useState({});
  const [imagePreview, setImagePreview] = useState(employee?.profileImage || null);

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.gender) newErrors.gender = 'Gender is required';
    if (!formData.dob) newErrors.dob = 'Date of birth is required';
    if (!formData.state) newErrors.state = 'State is required';
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    onSave(formData);
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, profileImage: reader.result });
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{employee ? 'Edit Employee' : 'Add Employee'}</h2>
          <button className="btn-close" onClick={onClose}>
            <i className="fas fa-times"></i>
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="image-upload-area" onClick={() => document.getElementById('imageInput').click()}>
            {imagePreview ? (
              <img src={imagePreview} alt="Preview" className="image-preview" />
            ) : (
              <div className="upload-icon">
                <i className="fas fa-cloud-upload-alt"></i>
              </div>
            )}
            <p style={{color: 'var(--text-muted)', fontSize: '0.9rem'}}>
              Click to upload profile image
            </p>
            <input
              id="imageInput"
              type="file"
              accept="image/*"
              style={{display: 'none'}}
              onChange={handleImageChange}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Full Name *</label>
              <input
                type="text"
                className="form-input"
                placeholder="Enter full name"
                value={formData.fullName}
                onChange={(e) => setFormData({...formData, fullName: e.target.value})}
              />
              {errors.fullName && <div className="error-message">{errors.fullName}</div>}
            </div>

            <div className="form-group">
              <label>Gender *</label>
              <select
                className="form-input"
                value={formData.gender}
                onChange={(e) => setFormData({...formData, gender: e.target.value})}
              >
                <option value="">Select gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
              {errors.gender && <div className="error-message">{errors.gender}</div>}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Date of Birth *</label>
              <input
                type="date"
                className="form-input"
                value={formData.dob}
                onChange={(e) => setFormData({...formData, dob: e.target.value})}
                max={new Date().toISOString().split('T')[0]}
              />
              {errors.dob && <div className="error-message">{errors.dob}</div>}
            </div>

            <div className="form-group">
              <label>State *</label>
              <select
                className="form-input"
                value={formData.state}
                onChange={(e) => setFormData({...formData, state: e.target.value})}
              >
                <option value="">Select state</option>
                {STATES.map(state => (
                  <option key={state} value={state}>{state}</option>
                ))}
              </select>
              {errors.state && <div className="error-message">{errors.state}</div>}
            </div>
          </div>

          <div className="form-row full">
            <div className="form-group">
              <label style={{display: 'flex', alignItems: 'center', gap: '10px'}}>
                <input
                  type="checkbox"
                  checked={formData.isActive}
                  onChange={(e) => setFormData({...formData, isActive: e.target.checked})}
                  style={{width: 'auto'}}
                />
                Active Status
              </label>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-success">
              <i className="fas fa-save"></i>
              {employee ? 'Update' : 'Add'} Employee
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EmployeeModal;
