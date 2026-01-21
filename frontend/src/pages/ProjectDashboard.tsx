import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { KPICard } from '../components/KPICard';
import { FilterBar } from '../components/FilterBar';
import { StatusBadge } from '../components/StatusBadge';
import { Button } from '../components/Button';
import { Modal } from '../components/Modal';
import { NotesSection } from '../components/NotesSection';
import type { ProblemType, SolvingStatus, TestEntry, Visibility } from '../types';
import { IssueDetailDrawer } from '../components/IssueDetailDrawer';

export const ProjectDashboard: React.FC = () => {
  const { currentProject, issues, user, logout, deleteIssue, updateIssue, addIssue } = useApp();
  const navigate = useNavigate();
  const [selectedModule, setSelectedModule] = useState('All');
  const [selectedProblemType, setSelectedProblemType] = useState<ProblemType | 'All'>('All');
  const [selectedStatus, setSelectedStatus] = useState<SolvingStatus | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIssue, setSelectedIssue] = useState<TestEntry | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [editingIssue, setEditingIssue] = useState<TestEntry | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    testDate: new Date().toISOString().split('T')[0],
    moduleName: '',
    problemName: '',
    explainProblem: '',
    problemType: 'Frontend' as ProblemType,
    problemValid: true,
    informedTo: '',
    informDate: new Date().toISOString().split('T')[0],
    solvingStatus: 'Open' as const,
    repeatedProblem: false,
    visibility: 'Overall' as Visibility,
    projectHolderUpdate: '',
  });

  if (!currentProject) {
    return null;
  }

  const projectIssues = issues.filter(issue => issue.projectId === currentProject.id);
  
  // Get unique modules
  const modules = Array.from(new Set(projectIssues.map(issue => issue.moduleName)));

  // Filter issues
  const filteredIssues = projectIssues.filter(issue => {
    const matchesModule = selectedModule === 'All' || issue.moduleName === selectedModule;
    const matchesType = selectedProblemType === 'All' || issue.problemType === selectedProblemType;
    const matchesStatus = selectedStatus === 'All' || issue.solvingStatus === selectedStatus;
    const matchesSearch = searchQuery === '' || 
      issue.problemName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      issue.moduleName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesModule && matchesType && matchesStatus && matchesSearch;
  });

  const stats = {
    totalIssues: projectIssues.length,
    open: projectIssues.filter(i => i.solvingStatus === 'Open').length,
    inProgress: projectIssues.filter(i => i.solvingStatus === 'In Progress').length,
    resolved: projectIssues.filter(i => i.solvingStatus === 'Resolved').length,
    closed: projectIssues.filter(i => i.solvingStatus === 'Closed').length,
  };

  const handleIssueClick = (issue: TestEntry) => {
    setSelectedIssue(issue);
    setIsDrawerOpen(true);
  };

  const handleEditIssue = (e: React.MouseEvent, issue: TestEntry) => {
    e.stopPropagation();
    setEditingIssue(issue);
    setSelectedIssue(issue);
    setIsDrawerOpen(true);
  };

  const handleDeleteIssue = (e: React.MouseEvent, issueId: string) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this issue?')) {
      deleteIssue(issueId);
    }
  };

  const handleAddIssue = () => {
    if (formData.moduleName && formData.problemName && formData.explainProblem && currentProject) {
      addIssue({
        ...formData,
        projectId: currentProject.id,
      });
      // Reset form
      setFormData({
        testDate: new Date().toISOString().split('T')[0],
        moduleName: '',
        problemName: '',
        explainProblem: '',
        problemType: 'Frontend',
        problemValid: true,
        informedTo: '',
        informDate: new Date().toISOString().split('T')[0],
        solvingStatus: 'Open',
        repeatedProblem: false,
        visibility: 'Overall',
        projectHolderUpdate: '',
      });
      setIsAddModalOpen(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <div className="hrms-header px-4 sm:px-6 md:px-8 py-4 sm:py-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
            <div className="flex-1">
              <h1 className="text-xl sm:text-2xl font-bold text-white mb-1">{currentProject.projectName}</h1>
              <p className="text-purple-100 text-xs sm:text-sm mb-3">{currentProject.description}</p>
              <div className="flex flex-wrap gap-2 sm:gap-3">
                <span className="hrms-pill bg-purple-700/50 backdrop-blur-sm text-white border border-purple-400/30 text-xs sm:text-sm">Role: {user?.role}</span>
                <span className="hrms-pill bg-purple-700/50 backdrop-blur-sm text-white border border-purple-400/30 text-xs sm:text-sm">Project: {currentProject.projectName}</span>
              </div>
            </div>
            <div className="flex items-center gap-2 sm:gap-3">
              <button className="hrms-pill bg-white/20 hover:bg-white/30 backdrop-blur-sm border border-white/30 transition-colors text-xs sm:text-sm">
                <span className="text-white">👤 {user?.name}</span>
              </button>
              <button 
                onClick={logout}
                className="hrms-pill bg-white/20 hover:bg-white/30 backdrop-blur-sm border border-white/30 transition-colors text-xs sm:text-sm"
              >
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
              className="text-white bg-gray-600 px-3 sm:px-4 py-1 rounded font-medium text-sm whitespace-nowrap"
            >
              Issues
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
        {/* Back Button */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={() => navigate('/')}
          className="text-gray-600 hover:text-gray-900 mb-4 text-sm font-medium"
        >
          ← Back to Projects
        </motion.button>
        
        {/* Page Header */}
        <div className="mb-6 flex flex-col sm:flex-row justify-between items-start gap-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">Issues</h2>
            <p className="text-gray-600 text-sm sm:text-base">Manage and track project issues</p>
          </div>
          <Button onClick={() => setIsAddModalOpen(true)} className="w-full sm:w-auto">
            + Add New Issue
          </Button>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4 mb-6 sm:mb-8">
          <KPICard label="Total Issues" value={stats.totalIssues} color="blue" icon="📊" />
          <KPICard label="Open" value={stats.open} color="red" icon="🔴" />
          <KPICard label="In Progress" value={stats.inProgress} color="amber" icon="🟡" />
          <KPICard label="Resolved" value={stats.resolved} color="blue" icon="🔵" />
          <KPICard label="Closed" value={stats.closed} color="green" icon="✅" />
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by problem name or module..."
            className="hrms-search w-full"
          />
        </div>

        {/* Filter Bar */}
        <FilterBar
          modules={modules}
          selectedModule={selectedModule}
          selectedProblemType={selectedProblemType}
          selectedStatus={selectedStatus}
          onModuleChange={setSelectedModule}
          onProblemTypeChange={setSelectedProblemType}
          onStatusChange={setSelectedStatus}
        />

        {/* Issues Table */}
        <div className="hrms-card overflow-hidden p-0">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] sm:min-w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Test Date
                  </th>
                  <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Module
                  </th>
                  <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Problem Name
                  </th>
                  <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden sm:table-cell">
                    Type
                  </th>
                  <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider hidden md:table-cell">
                    Repeated
                  </th>
                  <th className="px-3 sm:px-6 py-3 sm:py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredIssues.map((issue, index) => (
                  <motion.tr
                    key={issue.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    onClick={() => handleIssueClick(issue)}
                    className="hover:bg-gray-50 cursor-pointer transition-colors"
                  >
                    <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-xs sm:text-sm text-gray-900">
                      {new Date(issue.testDate).toLocaleDateString()}
                    </td>
                    <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-xs sm:text-sm text-gray-900 font-medium">
                      {issue.moduleName}
                    </td>
                    <td className="px-3 sm:px-6 py-3 sm:py-4 text-xs sm:text-sm text-gray-900">
                      <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
                        <span className="truncate max-w-[150px] sm:max-w-none">{issue.problemName}</span>
                        {issue.repeatedProblem && (
                          <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 sm:py-1 rounded whitespace-nowrap">
                            🔁 Repeated
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-xs sm:text-sm text-gray-600 hidden sm:table-cell">
                      {issue.problemType}
                    </td>
                    <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap">
                      <StatusBadge status={issue.solvingStatus} />
                    </td>
                    <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-xs sm:text-sm text-gray-600 hidden md:table-cell">
                      {issue.repeatedProblem ? 'Yes' : 'No'}
                    </td>
                    <td className="px-3 sm:px-6 py-3 sm:py-4 whitespace-nowrap text-xs sm:text-sm">
                      <div className="flex items-center gap-1 sm:gap-2" onClick={(e) => e.stopPropagation()}>
                        <button
                          onClick={(e) => handleEditIssue(e, issue)}
                          className="p-1.5 sm:p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-full transition-colors"
                          title="Edit Issue"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                        <button
                          onClick={(e) => handleDeleteIssue(e, issue.id)}
                          className="p-1.5 sm:p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors"
                          title="Delete Issue"
                        >
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
            {filteredIssues.length === 0 && (
              <div className="text-center py-12 text-gray-500">
                No issues found matching your filters.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Add New Issue Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => {
          setIsAddModalOpen(false);
          setFormData({
            testDate: new Date().toISOString().split('T')[0],
            moduleName: '',
            problemName: '',
            explainProblem: '',
            problemType: 'Frontend',
            problemValid: true,
            informedTo: '',
            informDate: new Date().toISOString().split('T')[0],
            solvingStatus: 'Open',
            repeatedProblem: false,
            visibility: 'Overall',
            projectHolderUpdate: '',
          });
        }}
        title="Add New Issue"
        size="xl"
      >
        <form onSubmit={(e) => { e.preventDefault(); handleAddIssue(); }} className="space-y-4">
          {/* First Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Test Date */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Test Date *
              </label>
              <input
                type="date"
                value={formData.testDate}
                onChange={(e) => setFormData({ ...formData, testDate: e.target.value })}
                required
                className="hrms-input w-full"
              />
            </div>

            {/* Module Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Module Name *
              </label>
              <input
                type="text"
                value={formData.moduleName}
                onChange={(e) => setFormData({ ...formData, moduleName: e.target.value })}
                required
                placeholder="e.g., Checkout, Authentication, Cart"
                className="hrms-input w-full"
              />
            </div>
          </div>

          {/* Problem Name - Full Width */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Problem Name *
            </label>
            <input
              type="text"
              value={formData.problemName}
              onChange={(e) => setFormData({ ...formData, problemName: e.target.value })}
              required
              placeholder="Brief description of the problem"
              className="hrms-input w-full"
            />
          </div>

          {/* Explain Problem - Full Width */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Explain Problem *
            </label>
            <textarea
              value={formData.explainProblem}
              onChange={(e) => setFormData({ ...formData, explainProblem: e.target.value })}
              required
              rows={4}
              placeholder="Detailed explanation of the problem..."
              className="hrms-input w-full"
            />
          </div>

          {/* Second Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Problem Type */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Problem Type *
              </label>
              <select
                value={formData.problemType}
                onChange={(e) => setFormData({ ...formData, problemType: e.target.value as ProblemType })}
                className="hrms-input w-full"
              >
                <option value="Data">Data</option>
                <option value="Frontend">Frontend</option>
                <option value="Backend">Backend</option>
                <option value="Filter">Filter</option>
                <option value="API">API</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Problem Valid */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Problem Valid *
              </label>
              <div className="flex gap-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    checked={formData.problemValid === true}
                    onChange={() => setFormData({ ...formData, problemValid: true })}
                    className="mr-2"
                  />
                  <span className="text-gray-700">Yes</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    checked={formData.problemValid === false}
                    onChange={() => setFormData({ ...formData, problemValid: false })}
                    className="mr-2"
                  />
                  <span className="text-gray-700">No</span>
                </label>
              </div>
            </div>
          </div>

          {/* Third Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Informed To */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Inform To *
              </label>
              <input
                type="text"
                value={formData.informedTo}
                onChange={(e) => setFormData({ ...formData, informedTo: e.target.value })}
                required
                placeholder="e.g., Frontend Team, Backend Team"
                className="hrms-input w-full"
              />
            </div>

            {/* Inform Date */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Inform Date *
              </label>
              <input
                type="date"
                value={formData.informDate}
                onChange={(e) => setFormData({ ...formData, informDate: e.target.value })}
                required
                className="hrms-input w-full"
              />
            </div>
          </div>

          {/* Fourth Row */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Repeated Problem */}
            <div>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={formData.repeatedProblem}
                  onChange={(e) => setFormData({ ...formData, repeatedProblem: e.target.checked })}
                  className="mr-2"
                />
                <span className="text-gray-700">Repeated Problem</span>
              </label>
            </div>

            {/* Visibility */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Visibility *
              </label>
              <div className="flex gap-4">
                <label className="flex items-center">
                  <input
                    type="radio"
                    checked={formData.visibility === 'Overall'}
                    onChange={() => setFormData({ ...formData, visibility: 'Overall' })}
                    className="mr-2"
                  />
                  <span className="text-gray-700">Overall</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    checked={formData.visibility === 'Separate'}
                    onChange={() => setFormData({ ...formData, visibility: 'Separate' })}
                    className="mr-2"
                  />
                  <span className="text-gray-700">Separate</span>
                </label>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-end gap-3 pt-4">
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                setIsAddModalOpen(false);
                setFormData({
                  testDate: new Date().toISOString().split('T')[0],
                  moduleName: '',
                  problemName: '',
                  explainProblem: '',
                  problemType: 'Frontend',
                  problemValid: true,
                  informedTo: '',
                  informDate: new Date().toISOString().split('T')[0],
                  solvingStatus: 'Open',
                  repeatedProblem: false,
                  visibility: 'Overall',
                  projectHolderUpdate: '',
                });
              }}
            >
              Cancel
            </Button>
            <Button type="submit">
              Submit Issue
            </Button>
          </div>
        </form>
      </Modal>

      {/* Issue Detail Drawer */}
      <IssueDetailDrawer
        issue={selectedIssue}
        isOpen={isDrawerOpen}
        onClose={() => {
          setIsDrawerOpen(false);
          setSelectedIssue(null);
        }}
      />

      {/* Notes Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <NotesSection 
          projectId={currentProject.id || currentProject._id} 
          userRole={user?.role || 'Tester'}
          currentUserId={user?.id || ''}
        />
      </div>
    </div>
  );
};

