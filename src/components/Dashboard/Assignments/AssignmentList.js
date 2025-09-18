// src/components/Dashboard/Assignments/AssignmentList.js
import React from 'react';

const AssignmentList = ({ assignments, projects, employees, onEdit, onDelete }) => {
  const getProjectName = (projectId) => {
    const project = projects.find(p => p.id === projectId);
    return project ? project.name : 'Unknown Project';
  };

  const getEmployeeName = (employeeId) => {
    const employee = employees.find(e => e.id === employeeId);
    return employee ? employee.name : 'Unknown Employee';
  };

  return (
    <div className="table-container">
      <table className="data-table">
        <thead>
          <tr>
            <th>Project</th>
            <th>Employee</th>
            <th>Role</th>
            <th>Assigned At</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {assignments.map(assignment => (
            <tr key={assignment.id}>
              <td>{getProjectName(assignment.projectId)}</td>
              <td>{getEmployeeName(assignment.employeeId)}</td>
              <td>{assignment.role}</td>
              <td>{assignment.assignedAt?.toDate().toLocaleDateString()}</td>
              <td>
                <button 
                  className="action-btn edit-btn"
                  onClick={() => onEdit(assignment)}
                >
                  Edit
                </button>
                <button 
                  className="action-btn delete-btn"
                  onClick={() => onDelete(assignment.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AssignmentList;