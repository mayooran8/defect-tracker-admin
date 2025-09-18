// src/components/Dashboard/Projects/ProjectList.js
import React from 'react';

const ProjectList = ({ projects, onEdit, onDelete }) => {
  return (
    <div className="table-container">
      <table className="data-table">
        <thead>
          <tr>
            <th>Project ID</th>
            <th>Name</th>
            <th>Description</th>
            <th>Duration (days)</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {projects.map(project => (
            <tr key={project.id}>
              <td>{project.projectId}</td>
              <td>{project.name}</td>
              <td>{project.description}</td>
              <td>{project.duration}</td>
              <td>
                <button 
                  className="action-btn edit-btn"
                  onClick={() => onEdit(project)}
                >
                  Edit
                </button>
                <button 
                  className="action-btn delete-btn"
                  onClick={() => onDelete(project.id)}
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

export default ProjectList;