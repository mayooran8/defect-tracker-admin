import React, { useState } from 'react';
import './AssignmentForm.css';

const AssignmentForm = ({ assignment, projects, employees, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    projectId: assignment?.projectId || '',
    employeeId: assignment?.employeeId || '',
    role: assignment?.role || ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const roles = [
    'Frontend Developer',
    'Backend Developer',
    'Full Stack Developer',
    'UI/UX Designer',
    'Quality Assurance',
    'Project Manager',
    'DevOps Engineer'
  ];

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h3>{assignment ? 'Edit Assignment' : 'Assign Project'}</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Project</label>
            <select
              name="projectId"
              value={formData.projectId}
              onChange={handleChange}
              required
            >
              <option value="">Select Project</option>
              {projects.map(project => (
                <option key={project.id} value={project.id}>
                  {project.name} ({project.projectId})
                </option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Employee</label>
            <select
              name="employeeId"
              value={formData.employeeId}
              onChange={handleChange}
              required
            >
              <option value="">Select Employee</option>
              {employees.map(employee => (
                <option key={employee.id} value={employee.id}>
                  {employee.name} ({employee.employeeId})
                </option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label>Role</label>
            <select
              name="role"
              value={formData.role}
              onChange={handleChange}
              required
            >
              <option value="">Select Role</option>
              {roles.map(role => (
                <option key={role} value={role}>{role}</option>
              ))}
            </select>
          </div>
          <div className="form-actions">
            <button type="button" onClick={onCancel}>Cancel</button>
            <button type="submit">{assignment ? 'Update' : 'Assign'}</button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AssignmentForm;