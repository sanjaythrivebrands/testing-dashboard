import React, { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { Project, TestEntry, UserRole } from '../types';
import { authAPI, projectsAPI, issuesAPI } from '../services/api';

interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

interface AppContextType {
  user: User | null;
  projects: Project[];
  issues: TestEntry[];
  currentProject: Project | null;
  loading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (userData: { name: string; email: string; password: string; role: string }) => Promise<void>;
  logout: () => void;
  setCurrentProject: (project: Project | null) => void;
  addProject: (project: Omit<Project, 'id' | 'createdAt'>) => Promise<void>;
  updateProject: (id: string, updates: Partial<Project>) => Promise<void>;
  deleteProject: (id: string) => Promise<void>;
  addIssue: (issue: any) => Promise<void>;
  updateIssue: (id: string, updates: any) => Promise<void>;
  deleteIssue: (id: string) => Promise<void>;
  fetchProjects: () => Promise<void>;
  fetchIssues: (projectId?: string) => Promise<void>;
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
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('user');
    return saved ? JSON.parse(saved) : null;
  });

  const [projects, setProjects] = useState<Project[]>([]);
  const [issues, setIssues] = useState<TestEntry[]>([]);
  const [currentProject, setCurrentProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(false);

  const isAuthenticated = !!user && !!localStorage.getItem('token');

  // Check authentication on mount
  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem('token');
      if (token && !user) {
        try {
          const response = await authAPI.getMe();
          setUser(response.data);
          localStorage.setItem('user', JSON.stringify(response.data));
        } catch (error) {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
        }
      }
    };
    checkAuth();
  }, []);

  // Fetch projects and issues when user logs in
  useEffect(() => {
    if (isAuthenticated) {
      fetchProjects();
      fetchIssues();
    }
  }, [isAuthenticated]);

  const login = async (email: string, password: string) => {
    try {
      const response = await authAPI.login({ email, password });
      const userData = response.data;
      
      localStorage.setItem('token', userData.token);
      localStorage.setItem('user', JSON.stringify(userData));
      
      setUser(userData);
      
      // Fetch data after login
      await fetchProjects();
      await fetchIssues();
    } catch (error: any) {
      throw new Error(error.message || 'Login failed');
    }
  };

  const register = async (userData: { name: string; email: string; password: string; role: string }) => {
    try {
      const response = await authAPI.register(userData);
      const data = response.data;
      
      localStorage.setItem('token', data.token);
      localStorage.setItem('user', JSON.stringify(data));
      
      setUser(data);
      
      // Fetch data after registration
      await fetchProjects();
      await fetchIssues();
    } catch (error: any) {
      throw new Error(error.message || 'Registration failed');
    }
  };

  const logout = () => {
    authAPI.logout();
    setUser(null);
    setProjects([]);
    setIssues([]);
    setCurrentProject(null);
  };

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const response = await projectsAPI.getAll();
      const projectsData = response.data || [];
      // Ensure all projects have id field
      const normalizedProjects = projectsData.map((p: any) => ({
        ...p,
        id: p.id || p._id
      }));
      setProjects(normalizedProjects);
    } catch (error) {
      console.error('Failed to fetch projects:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchIssues = async (projectId?: string) => {
    try {
      setLoading(true);
      const response = projectId 
        ? await issuesAPI.getByProject(projectId)
        : await issuesAPI.getAll();
      const issuesData = response.data || [];
      // Ensure all issues have id field
      const normalizedIssues = issuesData.map((i: any) => ({
        ...i,
        id: i.id || i._id,
        projectId: typeof i.projectId === 'object' ? i.projectId._id || i.projectId.id : i.projectId
      }));
      setIssues(normalizedIssues);
    } catch (error) {
      console.error('Failed to fetch issues:', error);
    } finally {
      setLoading(false);
    }
  };

  const addProject = async (projectData: Omit<Project, 'id' | 'createdAt'>) => {
    try {
      const response = await projectsAPI.create(projectData);
      const newProject = response.data;
      // Ensure the project has an id field
      if (newProject._id && !newProject.id) {
        newProject.id = newProject._id;
      }
      setProjects([...projects, newProject]);
    } catch (error: any) {
      throw new Error(error.message || 'Failed to create project');
    }
  };

  const updateProject = async (id: string, updates: Partial<Project>) => {
    try {
      const response = await projectsAPI.update(id, updates);
      const updatedProject = response.data;
      // Ensure the project has an id field
      if (updatedProject._id && !updatedProject.id) {
        updatedProject.id = updatedProject._id;
      }
      setProjects(projects.map(project => 
        (project.id === id || project._id === id) ? updatedProject : project
      ));
    } catch (error: any) {
      throw new Error(error.message || 'Failed to update project');
    }
  };

  const deleteProject = async (id: string) => {
    try {
      await projectsAPI.delete(id);
      setProjects(projects.filter(project => project.id !== id));
      setIssues(issues.filter(issue => issue.projectId !== id));
      if (currentProject?.id === id) {
        setCurrentProject(null);
      }
    } catch (error: any) {
      throw new Error(error.message || 'Failed to delete project');
    }
  };

  const addIssue = async (issueData: any) => {
    try {
      const response = await issuesAPI.create(issueData);
      const newIssue = response.data;
      // Ensure the issue has an id field
      if (newIssue._id && !newIssue.id) {
        newIssue.id = newIssue._id;
      }
      if (typeof newIssue.projectId === 'object') {
        newIssue.projectId = newIssue.projectId._id || newIssue.projectId.id;
      }
      setIssues([...issues, newIssue]);
    } catch (error: any) {
      throw new Error(error.message || 'Failed to create issue');
    }
  };

  const updateIssue = async (id: string, updates: any) => {
    try {
      const response = await issuesAPI.update(id, updates);
      const updatedIssue = response.data;
      // Ensure the issue has an id field
      if (updatedIssue._id && !updatedIssue.id) {
        updatedIssue.id = updatedIssue._id;
      }
      if (typeof updatedIssue.projectId === 'object') {
        updatedIssue.projectId = updatedIssue.projectId._id || updatedIssue.projectId.id;
      }
      setIssues(issues.map(issue => 
        (issue.id === id || issue._id === id) ? updatedIssue : issue
      ));
    } catch (error: any) {
      throw new Error(error.message || 'Failed to update issue');
    }
  };

  const deleteIssue = async (id: string) => {
    try {
      await issuesAPI.delete(id);
      setIssues(issues.filter(issue => issue.id !== id));
    } catch (error: any) {
      throw new Error(error.message || 'Failed to delete issue');
    }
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
        user,
        projects,
        issues,
        currentProject,
        loading,
        isAuthenticated,
        login,
        register,
        logout,
        setCurrentProject,
        addProject,
        updateProject,
        deleteProject,
        addIssue,
        updateIssue,
        deleteIssue,
        fetchProjects,
        fetchIssues,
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
