// src/components/Dashboard/Employees/Employees.js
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
import { generatePassword, sendPasswordEmail } from '../../../services/emailServices';
import EmployeeForm from './EmployeeForm';
import EmployeeList from './EmployeeList';
import './Employees.css';

const Employees = () => {
  const [employees, setEmployees] = useState([]);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, 'employees'), (snapshot) => {
      const employeesData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setEmployees(employeesData);
    });

    return unsubscribe;
  }, []);

  const handleAddEmployee = async (employeeData) => {
    try {
      const password = generatePassword();
      const employeeWithPassword = {
        ...employeeData,
        password,
        createdAt: new Date()
      };

      const docRef = await addDoc(collection(db, 'employees'), employeeWithPassword);
      
      // Send email with password
      const emailSent = await sendPasswordEmail(
        employeeData.email, 
        password, 
        employeeData.name
      );
      
      if (emailSent) {
        alert('Employee added successfully and password sent via email');
      } else {
        alert('Employee added but failed to send email. Password: ' + password);
      }
      
      setShowForm(false);
    } catch (error) {
      console.error('Error adding employee:', error);
    }
  };

  const handleEditEmployee = async (employeeId, employeeData) => {
    try {
      await updateDoc(doc(db, 'employees', employeeId), employeeData);
      setEditingEmployee(null);
    } catch (error) {
      console.error('Error updating employee:', error);
    }
  };

  const handleDeleteEmployee = async (employeeId) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      try {
        await deleteDoc(doc(db, 'employees', employeeId));
      } catch (error) {
        console.error('Error deleting employee:', error);
      }
    }
  };

  return (
    <div className="employees-container">
      <div className="employees-header">
        <h2>Employees Management</h2>
        <button 
          className="btn-primary"
          onClick={() => setShowForm(true)}
        >
          Add New Employee
        </button>
      </div>

      {showForm && (
        <EmployeeForm
          onSubmit={handleAddEmployee}
          onCancel={() => setShowForm(false)}
        />
      )}

      {editingEmployee && (
        <EmployeeForm
          employee={editingEmployee}
          onSubmit={(data) => handleEditEmployee(editingEmployee.id, data)}
          onCancel={() => setEditingEmployee(null)}
        />
      )}

      <EmployeeList
        employees={employees}
        onEdit={setEditingEmployee}
        onDelete={handleDeleteEmployee}
      />
    </div>
  );
};

export default Employees;