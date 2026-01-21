import { useEffect } from 'react';
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useParams } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import { ProjectSelection } from './pages/ProjectSelection';
import { ProjectDashboard } from './pages/ProjectDashboard';
import { Dashboard } from './pages/Dashboard';
import { Reports } from './pages/Reports';
import { AddTestPage } from './pages/AddTestPage';
import { mockProjects, mockIssues } from './data/mockData';

// Component to initialize mock data
const DataInitializer: React.FC = () => {
  useEffect(() => {
    // Initialize mock data if localStorage is empty
    const savedProjects = localStorage.getItem('projects');
    const savedIssues = localStorage.getItem('issues');
    
    if (!savedProjects || JSON.parse(savedProjects).length === 0) {
      localStorage.setItem('projects', JSON.stringify(mockProjects));
    }
    
    if (!savedIssues || JSON.parse(savedIssues).length === 0) {
      localStorage.setItem('issues', JSON.stringify(mockIssues));
    }
  }, []); // Only run once on mount

  return null;
};

// Main App Routes
const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<ProjectSelection />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/reports" element={<Reports />} />
      <Route 
        path="/project/:projectId" 
        element={<ProjectDashboardWrapper />} 
      />
      <Route 
        path="/add-test" 
        element={<AddTestPage />} 
      />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
};

// Wrapper to set current project from URL
const ProjectDashboardWrapper: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const { currentProject, setCurrentProject, projects } = useApp();

  useEffect(() => {
    if (projectId && (!currentProject || currentProject.id !== projectId)) {
      const project = projects.find(p => p.id === projectId);
      if (project) {
        setCurrentProject(project);
      }
    }
  }, [projectId, currentProject, projects, setCurrentProject]);

  if (!currentProject || currentProject.id !== projectId) {
    return <div className="min-h-screen p-8 flex items-center justify-center">
      <p className="text-gray-400">Loading project...</p>
    </div>;
  }

  return <ProjectDashboard />;
};

function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <DataInitializer />
        <AppRoutes />
      </AppProvider>
    </BrowserRouter>
  );
}

export default App;
