// src/components/Dashboard/Projects/Projects.js
import React, { useState, useEffect } from 'react';
import { 
  collection, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  onSnapshot 
} from 'firebase/firestore';
import { db } from '../../../services/firebase';
import ProjectForm from './ProjectForm';
import ProjectList from './ProjectList';
import './Projects.css';

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [editingProject, setEditingProject] = useState(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'projects'), (snapshot) => {
      const projectsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setProjects(projectsData);
    });

    return unsubscribe;
  }, []);

  const handleAddProject = async (projectData) => {
    try {
      await addDoc(collection(db, 'projects'), {
        ...projectData,
        createdAt: new Date()
      });
      setShowForm(false);
    } catch (error) {
      console.error('Error adding project:', error);
    }
  };

  const handleEditProject = async (projectId, projectData) => {
    try {
      await updateDoc(doc(db, 'projects', projectId), projectData);
      setEditingProject(null);
    } catch (error) {
      console.error('Error updating project:', error);
    }
  };

  const handleDeleteProject = async (projectId) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      try {
        await deleteDoc(doc(db, 'projects', projectId));
      } catch (error) {
        console.error('Error deleting project:', error);
      }
    }
  };

  return (
    <div className="projects-container">
      <div className="projects-header">
        <h2>Projects Management</h2>
        <button 
          className="btn-primary"
          onClick={() => setShowForm(true)}
        >
          Add New Project
        </button>
      </div>

      {showForm && (
        <ProjectForm
          onSubmit={handleAddProject}
          onCancel={() => setShowForm(false)}
        />
      )}

      {editingProject && (
        <ProjectForm
          project={editingProject}
          onSubmit={(data) => handleEditProject(editingProject.id, data)}
          onCancel={() => setEditingProject(null)}
        />
      )}

      <ProjectList
        projects={projects}
        onEdit={setEditingProject}
        onDelete={handleDeleteProject}
      />
    </div>
  );
};

export default Projects;