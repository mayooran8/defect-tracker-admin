// src/components/Dashboard/Dashboard.js
import React, { useState } from 'react';
import Header from '../Shared/Header';
import Sidebar from '../Shared/Sidebar';
import Projects from './Projects/Projects';
import Employees from './Employees/Employees';
import Assignments from './Assignments/Assignments';
import './dashboard.css';

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('projects');

  const renderContent = () => {
    switch (activeTab) {
      case 'projects':
        return <Projects />;
      case 'employees':
        return <Employees />;
      case 'assignments':
        return <Assignments />;
      default:
        return <div>Select a section</div>;
    }
  };

  return (
    <div className="dashboard-container">
      <Header />
      <div className="dashboard-content">
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
        <main className="main-content">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};

export default Dashboard;