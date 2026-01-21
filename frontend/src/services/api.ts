// API Base URL
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Helper function to get auth token
const getAuthToken = (): string | null => {
  return localStorage.getItem('token');
};

// Helper function to make authenticated requests
// Helper to normalize MongoDB _id to id
const normalizeData = (data: any): any => {
  if (Array.isArray(data)) {
    return data.map(item => normalizeData(item));
  }
  
  if (data && typeof data === 'object') {
    const normalized: any = {};
    for (const key in data) {
      if (key === '_id') {
        normalized.id = data[key];
      } else if (key === 'projectId' && typeof data[key] === 'object' && data[key]._id) {
        // Handle populated projectId
        normalized.projectId = data[key]._id;
        normalized.project = normalizeData(data[key]);
      } else if (key === 'createdBy' && typeof data[key] === 'object' && data[key]._id) {
        // Handle populated createdBy
        normalized.createdBy = data[key]._id;
        normalized.createdByUser = normalizeData(data[key]);
      } else if (typeof data[key] === 'object' && data[key] !== null && !Array.isArray(data[key]) && !(data[key] instanceof Date)) {
        normalized[key] = normalizeData(data[key]);
      } else {
        normalized[key] = data[key];
      }
    }
    return normalized;
  }
  
  return data;
};

const fetchWithAuth = async (url: string, options: RequestInit = {}) => {
  const token = getAuthToken();
  
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${url}`, {
    ...options,
    headers,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || 'An error occurred');
  }

  // Normalize _id to id in response data
  if (data.data) {
    data.data = normalizeData(data.data);
  }

  return data;
};

// Auth API
export const authAPI = {
  register: async (userData: { name: string; email: string; password: string; role: string }) => {
    return fetchWithAuth('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  },

  login: async (credentials: { email: string; password: string }) => {
    return fetchWithAuth('/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  },

  getMe: async () => {
    return fetchWithAuth('/auth/me');
  },

  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },
};

// Projects API
export const projectsAPI = {
  getAll: async () => {
    return fetchWithAuth('/projects');
  },

  getById: async (id: string) => {
    return fetchWithAuth(`/projects/${id}`);
  },

  create: async (projectData: { projectName: string; description: string; owner: string }) => {
    return fetchWithAuth('/projects', {
      method: 'POST',
      body: JSON.stringify(projectData),
    });
  },

  update: async (id: string, projectData: Partial<{ projectName: string; description: string; owner: string }>) => {
    return fetchWithAuth(`/projects/${id}`, {
      method: 'PUT',
      body: JSON.stringify(projectData),
    });
  },

  delete: async (id: string) => {
    return fetchWithAuth(`/projects/${id}`, {
      method: 'DELETE',
    });
  },

  getStats: async (id: string) => {
    return fetchWithAuth(`/projects/${id}/stats`);
  },
};

// Notes API
export const notesAPI = {
  getByProject: async (projectId: string) => {
    return fetchWithAuth(`/notes/project/${projectId}`);
  },

  getById: async (id: string) => {
    return fetchWithAuth(`/notes/${id}`);
  },

  create: async (noteData: { projectId: string; content: string }) => {
    return fetchWithAuth('/notes', {
      method: 'POST',
      body: JSON.stringify(noteData),
    });
  },

  update: async (id: string, content: string) => {
    return fetchWithAuth(`/notes/${id}`, {
      method: 'PUT',
      body: JSON.stringify({ content }),
    });
  },

  delete: async (id: string) => {
    return fetchWithAuth(`/notes/${id}`, {
      method: 'DELETE',
    });
  },

  getAll: async () => {
    return fetchWithAuth('/notes'); // Admin only
  },
};

// Issues API
export const issuesAPI = {
  getAll: async (projectId?: string) => {
    const url = projectId ? `/issues?projectId=${projectId}` : '/issues';
    return fetchWithAuth(url);
  },

  getByProject: async (projectId: string) => {
    return fetchWithAuth(`/issues/project/${projectId}`);
  },

  getById: async (id: string) => {
    return fetchWithAuth(`/issues/${id}`);
  },

  create: async (issueData: any) => {
    return fetchWithAuth('/issues', {
      method: 'POST',
      body: JSON.stringify(issueData),
    });
  },

  update: async (id: string, issueData: any) => {
    return fetchWithAuth(`/issues/${id}`, {
      method: 'PUT',
      body: JSON.stringify(issueData),
    });
  },

  delete: async (id: string) => {
    return fetchWithAuth(`/issues/${id}`, {
      method: 'DELETE',
    });
  },

  getDashboardStats: async () => {
    return fetchWithAuth('/issues/stats/dashboard');
  },
};
