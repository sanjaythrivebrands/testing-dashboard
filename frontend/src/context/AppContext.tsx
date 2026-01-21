import React, { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { Project, TestEntry, UserRole } from '../types';

interface AppContextType {
  projects: Project[];
  issues: TestEntry[];
  currentProject: Project | null;
  userRole: UserRole;
  setUserRole: (role: UserRole) => void;
  setCurrentProject: (project: Project | null) => void;
  addProject: (project: Omit<Project, 'id' | 'createdAt'>) => void;
  updateProject: (id: string, updates: Partial<Project>) => void;
  deleteProject: (id: string) => void;
  addIssue: (issue: Omit<TestEntry, 'id'>) => void;
  updateIssue: (id: string, updates: Partial<TestEntry>) => void;
  deleteIssue: (id: string) => void;
  getProjectStats: (projectId: string) => {
    totalIssues: number;
    open: number;
    inProgress: number;
    resolved: number;
    closed: number;
  };
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [projects, setProjects] = useState<Project[]>(() => {
    const saved = localStorage.getItem('projects');
    return saved ? JSON.parse(saved) : [];
  });

  const [issues, setIssues] = useState<TestEntry[]>(() => {
    const saved = localStorage.getItem('issues');
    return saved ? JSON.parse(saved) : [];
  });

  const [currentProject, setCurrentProject] = useState<Project | null>(() => {
    const saved = localStorage.getItem('currentProject');
    return saved ? JSON.parse(saved) : null;
  });

  const [userRole, setUserRole] = useState<UserRole>(() => {
    const saved = localStorage.getItem('userRole');
    return (saved as UserRole) || 'Tester';
  });

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem('projects', JSON.stringify(projects));
  }, [projects]);

  useEffect(() => {
    localStorage.setItem('issues', JSON.stringify(issues));
  }, [issues]);

  useEffect(() => {
    if (currentProject) {
      localStorage.setItem('currentProject', JSON.stringify(currentProject));
    } else {
      localStorage.removeItem('currentProject');
    }
  }, [currentProject]);

  useEffect(() => {
    localStorage.setItem('userRole', userRole);
  }, [userRole]);

  const addProject = (projectData: Omit<Project, 'id' | 'createdAt'>) => {
    const newProject: Project = {
      ...projectData,
      id: `proj-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setProjects([...projects, newProject]);
  };

  const updateProject = (id: string, updates: Partial<Project>) => {
    setProjects(projects.map(project => 
      project.id === id ? { ...project, ...updates } : project
    ));
  };

  const deleteProject = (id: string) => {
    setProjects(projects.filter(project => project.id !== id));
    // Also delete all issues associated with this project
    setIssues(issues.filter(issue => issue.projectId !== id));
    // Clear current project if it's the deleted one
    if (currentProject?.id === id) {
      setCurrentProject(null);
    }
  };

  const addIssue = (issueData: Omit<TestEntry, 'id'>) => {
    const newIssue: TestEntry = {
      ...issueData,
      id: `issue-${Date.now()}`,
    };
    setIssues([...issues, newIssue]);
  };

  const updateIssue = (id: string, updates: Partial<TestEntry>) => {
    setIssues(issues.map(issue => 
      issue.id === id 
        ? { ...issue, ...updates, closeDate: updates.solvingStatus === 'Closed' && !issue.closeDate ? new Date().toISOString() : issue.closeDate }
        : issue
    ));
  };

  const deleteIssue = (id: string) => {
    setIssues(issues.filter(issue => issue.id !== id));
  };

  const getProjectStats = (projectId: string) => {
    const projectIssues = issues.filter(issue => issue.projectId === projectId);
    return {
      totalIssues: projectIssues.length,
      open: projectIssues.filter(i => i.solvingStatus === 'Open').length,
      inProgress: projectIssues.filter(i => i.solvingStatus === 'In Progress').length,
      resolved: projectIssues.filter(i => i.solvingStatus === 'Resolved').length,
      closed: projectIssues.filter(i => i.solvingStatus === 'Closed').length,
    };
  };

  return (
    <AppContext.Provider
      value={{
        projects,
        issues,
        currentProject,
        userRole,
        setUserRole,
        setCurrentProject,
        addProject,
        updateProject,
        deleteProject,
        addIssue,
        updateIssue,
        deleteIssue,
        getProjectStats,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

