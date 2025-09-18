// src/components/Dashboard/Assignments/Assignments.js
import React, { useState, useEffect } from 'react';
import { 
  collection, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  doc, 
  onSnapshot,
  query,
  where 
} from 'firebase/firestore';
import { db } from '../../../services/firebase';
import AssignmentForm from './AssignmentForm';
import AssignmentList from './AssignmentList';
import './Assignments.css';

const Assignments = () => {
  const [assignments, setAssignments] = useState([]);
  const [projects, setProjects] = useState([]);
  const [employees, setEmployees] = useState([]);
  const [editingAssignment, setEditingAssignment] = useState(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    // Fetch assignments
    const unsubscribeAssignments = onSnapshot(collection(db, 'assignments'), (snapshot) => {
      const assignmentsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setAssignments(assignmentsData);
    });

    // Fetch projects
    const unsubscribeProjects = onSnapshot(collection(db, 'projects'), (snapshot) => {
      const projectsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setProjects(projectsData);
    });

    // Fetch employees
    const unsubscribeEmployees = onSnapshot(collection(db, 'employees'), (snapshot) => {
      const employeesData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setEmployees(employeesData);
    });

    return () => {
      unsubscribeAssignments();
      unsubscribeProjects();
      unsubscribeEmployees();
    };
  }, []);

  const handleAddAssignment = async (assignmentData) => {
    try {
      await addDoc(collection(db, 'assignments'), {
        ...assignmentData,
        assignedAt: new Date()
      });
      setShowForm(false);
    } catch (error) {
      console.error('Error adding assignment:', error);
    }
  };

  const handleEditAssignment = async (assignmentId, assignmentData) => {
    try {
      await updateDoc(doc(db, 'assignments', assignmentId), assignmentData);
      setEditingAssignment(null);
    } catch (error) {
      console.error('Error updating assignment:', error);
    }
  };

  const handleDeleteAssignment = async (assignmentId) => {
    if (window.confirm('Are you sure you want to delete this assignment?')) {
      try {
        await deleteDoc(doc(db, 'assignments', assignmentId));
      } catch (error) {
        console.error('Error deleting assignment:', error);
      }
    }
  };

  return (
    <div className="assignments-container">
      <div className="assignments-header">
        <h2>Project Assignments</h2>
        <button 
          className="btn-primary"
          onClick={() => setShowForm(true)}
        >
          Assign Project
        </button>
      </div>

      {showForm && (
        <AssignmentForm
          projects={projects}
          employees={employees}
          onSubmit={handleAddAssignment}
          onCancel={() => setShowForm(false)}
        />
      )}

      {editingAssignment && (
        <AssignmentForm
          assignment={editingAssignment}
          projects={projects}
          employees={employees}
          onSubmit={(data) => handleEditAssignment(editingAssignment.id, data)}
          onCancel={() => setEditingAssignment(null)}
        />
      )}

      <AssignmentList
        assignments={assignments}
        projects={projects}
        employees={employees}
        onEdit={setEditingAssignment}
        onDelete={handleDeleteAssignment}
      />
    </div>
  );
};

export default Assignments;