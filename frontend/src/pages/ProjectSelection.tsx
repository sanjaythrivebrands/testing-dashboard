import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { GlassCard } from '../components/GlassCard';
import { Button } from '../components/Button';
import { Modal } from '../components/Modal';
import type { Project } from '../types';

export const ProjectSelection: React.FC = () => {
  const { projects, setCurrentProject, addProject, updateProject, deleteProject, getProjectStats, userRole, setUserRole } = useApp();
  const navigate = useNavigate();
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [newProject, setNewProject] = useState({ projectName: '', description: '', owner: '' });

  const handleCreateProject = () => {
    if (newProject.projectName && newProject.description && newProject.owner) {
      addProject(newProject);
      setNewProject({ projectName: '', description: '', owner: '' });
      setIsCreateModalOpen(false);
    }
  };

  const handleSelectProject = (project: Project) => {
    setCurrentProject(project);
    navigate(`/project/${project.id}`);
  };

  const handleEditProject = (e: React.MouseEvent, project: Project) => {
    e.stopPropagation();
    setEditingProject(project);
    setNewProject({
      projectName: project.projectName,
      description: project.description,
      owner: project.owner,
    });
    setIsEditModalOpen(true);
  };

  const handleDeleteProject = (e: React.MouseEvent, projectId: string) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this project? This will also delete all associated issues.')) {
      deleteProject(projectId);
    }
  };

  const handleUpdateProject = () => {
    if (editingProject && newProject.projectName && newProject.description && newProject.owner) {
      updateProject(editingProject.id, newProject);
      setEditingProject(null);
      setNewProject({ projectName: '', description: '', owner: '' });
      setIsEditModalOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <div className="hrms-header px-4 sm:px-6 md:px-8 py-4 sm:py-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
            <div className="flex-1">
              <h1 className="text-xl sm:text-2xl font-bold text-white mb-1">Project Testing Portal</h1>
              <p className="text-purple-100 text-xs sm:text-sm mb-3">Manage projects, track issues, and monitor testing progress</p>
              <div className="flex flex-wrap gap-2 sm:gap-3">
                <span className="hrms-pill bg-purple-700/50 backdrop-blur-sm text-white border border-purple-400/30 text-xs sm:text-sm">Role: {userRole}</span>
                <span className="hrms-pill bg-purple-700/50 backdrop-blur-sm text-white border border-purple-400/30 text-xs sm:text-sm">admin@testhub.com</span>
              </div>
            </div>
            <div className="flex items-center gap-2 sm:gap-3">
              <button className="hrms-pill bg-white/20 hover:bg-white/30 backdrop-blur-sm border border-white/30 transition-colors text-xs sm:text-sm">
                <span className="text-white">👤 Admin User</span>
              </button>
              <button className="hrms-pill bg-white/20 hover:bg-white/30 backdrop-blur-sm border border-white/30 transition-colors text-xs sm:text-sm">
                <span className="text-white">🚪 Logout</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Bar */}
      <div className="hrms-nav px-4 sm:px-6 md:px-8 py-3">
        <div className="max-w-7xl mx-auto overflow-x-auto">
          <div className="flex gap-4 sm:gap-6 min-w-max">
            <button 
              onClick={() => navigate('/dashboard')}
              className="text-white hover:text-gray-200 font-medium text-sm whitespace-nowrap"
            >
              Dashboard
            </button>
            <button 
              onClick={() => navigate('/')}
              className="text-white bg-gray-600 px-3 sm:px-4 py-1 rounded font-medium text-sm whitespace-nowrap"
            >
              Projects
            </button>
            <button 
              onClick={() => navigate('/reports')}
              className="text-white hover:text-gray-200 font-medium text-sm whitespace-nowrap"
            >
              Reports
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-4 sm:py-6 md:py-8">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">Projects</h2>
            <p className="text-gray-600 text-sm sm:text-base">Manage your testing projects</p>
          </div>
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 sm:gap-4 w-full sm:w-auto">
            <span className="text-gray-600 text-sm">Role:</span>
            <div className="bg-gray-100 rounded-full p-1 flex gap-1">
              <button
                onClick={() => setUserRole('Tester')}
                className={`px-3 sm:px-4 py-1 rounded-full text-xs sm:text-sm font-medium transition-all ${
                  userRole === 'Tester'
                    ? 'bg-primary-blue text-white'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Tester
              </button>
              <button
                onClick={() => setUserRole('Project Handler')}
                className={`px-3 sm:px-4 py-1 rounded-full text-xs sm:text-sm font-medium transition-all ${
                  userRole === 'Project Handler'
                    ? 'bg-primary-blue text-white'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                Project Handler
              </button>
            </div>
          </div>
        </div>

        {/* Action Bar */}
        <div className="mb-6 flex justify-end">
          <Button onClick={() => setIsCreateModalOpen(true)}>
            + Add New Project
          </Button>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {projects.map((project, index) => {
            const stats = getProjectStats(project.id);
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <GlassCard
                  onClick={() => handleSelectProject(project)}
                  hover={true}
                >
                  <div className="relative space-y-4">
                    {/* Edit and Delete Icons */}
                    <div className="absolute top-0 right-0 flex gap-2">
                      <button
                        onClick={(e) => handleEditProject(e, project)}
                        className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors"
                        title="Edit Project"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                      </button>
                      <button
                        onClick={(e) => handleDeleteProject(e, project.id)}
                        className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors"
                        title="Delete Project"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </button>
                    </div>
                    
                    <div>
                      <h3 className="text-xl font-bold text-gray-900 mb-1 pr-16">{project.projectName}</h3>
                      <p className="text-gray-600 text-sm mb-3">{project.description}</p>
                      <span className="hrms-status-active">Active</span>
                    </div>
                    
                    <div className="border-t border-gray-200 pt-4 space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Owner:</span>
                        <span className="text-gray-900 font-medium">{project.owner}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Total Issues:</span>
                        <span className="text-gray-900 font-semibold">{stats.totalIssues}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Open:</span>
                        <span className="text-status-red font-medium">{stats.open}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-600">Closed:</span>
                        <span className="text-status-green font-medium">{stats.closed}</span>
                      </div>
                    </div>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>

        {projects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <p className="text-gray-600 text-lg mb-4">No projects yet. Create your first project!</p>
          </motion.div>
        )}

        {/* Create Project Modal */}
        <Modal
          isOpen={isCreateModalOpen}
          onClose={() => {
            setIsCreateModalOpen(false);
            setNewProject({ projectName: '', description: '', owner: '' });
          }}
          title="Create New Project"
        >
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Project Name *
              </label>
              <input
                type="text"
                value={newProject.projectName}
                onChange={(e) => setNewProject({ ...newProject, projectName: e.target.value })}
                className="hrms-input w-full"
                placeholder="Enter project name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description *
              </label>
              <textarea
                value={newProject.description}
                onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                className="hrms-input w-full"
                placeholder="Enter project description"
                rows={3}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Owner *
              </label>
              <input
                type="text"
                value={newProject.owner}
                onChange={(e) => setNewProject({ ...newProject, owner: e.target.value })}
                className="hrms-input w-full"
                placeholder="Enter owner name"
              />
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <Button variant="secondary" onClick={() => {
                setIsCreateModalOpen(false);
                setNewProject({ projectName: '', description: '', owner: '' });
              }}>
                Cancel
              </Button>
              <Button onClick={handleCreateProject}>
                Create Project
              </Button>
            </div>
          </div>
        </Modal>

        {/* Edit Project Modal */}
        <Modal
          isOpen={isEditModalOpen}
          onClose={() => {
            setIsEditModalOpen(false);
            setEditingProject(null);
            setNewProject({ projectName: '', description: '', owner: '' });
          }}
          title="Edit Project"
        >
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Project Name *
              </label>
              <input
                type="text"
                value={newProject.projectName}
                onChange={(e) => setNewProject({ ...newProject, projectName: e.target.value })}
                className="hrms-input w-full"
                placeholder="Enter project name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description *
              </label>
              <textarea
                value={newProject.description}
                onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                className="hrms-input w-full"
                placeholder="Enter project description"
                rows={3}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Owner *
              </label>
              <input
                type="text"
                value={newProject.owner}
                onChange={(e) => setNewProject({ ...newProject, owner: e.target.value })}
                className="hrms-input w-full"
                placeholder="Enter owner name"
              />
            </div>
            <div className="flex justify-end gap-3 mt-6">
              <Button variant="secondary" onClick={() => {
                setIsEditModalOpen(false);
                setEditingProject(null);
                setNewProject({ projectName: '', description: '', owner: '' });
              }}>
                Cancel
              </Button>
              <Button onClick={handleUpdateProject}>
                Update Project
              </Button>
            </div>
          </div>
        </Modal>
      </div>
    </div>
  );
};

