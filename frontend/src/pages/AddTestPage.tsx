import { useState } from 'react';
import { motion } from 'framer-motion';
import { useApp } from '../context/AppContext';
import { Button } from '../components/Button';
import type { ProblemType, Visibility } from '../types';
import { useNavigate } from 'react-router-dom';

export const AddTestPage: React.FC = () => {
  const { currentProject, addIssue, user } = useApp();
  const navigate = useNavigate();
  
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
    return (
      <div className="min-h-screen p-8 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-400 text-lg mb-4">Please select a project first</p>
          <Button onClick={() => navigate('/')}>Go to Projects</Button>
        </div>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.moduleName && formData.problemName && formData.explainProblem) {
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
      alert('Issue added successfully!');
      navigate(`/project/${currentProject.id}`, { replace: true });
    }
  };

  if (user?.role !== 'Tester' && user?.role !== 'Admin') {
    return (
      <div className="min-h-screen p-8 flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-400 text-lg mb-4">Only Testers and Admins can add new issues</p>
          <Button onClick={() => navigate('/')}>Go Back</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="mb-8">
            <button
              onClick={() => navigate(`/project/${currentProject.id}`)}
              className="text-gray-400 hover:text-white mb-4"
            >
              ← Back to Dashboard
            </button>
            <h1 className="text-4xl font-bold text-white mb-2">Add New Test / Bug</h1>
            <p className="text-gray-400">Project: {currentProject.projectName}</p>
          </div>

          <form onSubmit={handleSubmit} className="glass rounded-xl p-6 space-y-6">
            {/* Test Date */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Test Date *
              </label>
              <input
                type="date"
                value={formData.testDate}
                onChange={(e) => setFormData({ ...formData, testDate: e.target.value })}
                required
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            {/* Module Name */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Module Name *
              </label>
              <input
                type="text"
                value={formData.moduleName}
                onChange={(e) => setFormData({ ...formData, moduleName: e.target.value })}
                required
                placeholder="e.g., Checkout, Authentication, Cart"
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            {/* Problem Name */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Problem Name *
              </label>
              <input
                type="text"
                value={formData.problemName}
                onChange={(e) => setFormData({ ...formData, problemName: e.target.value })}
                required
                placeholder="Brief description of the problem"
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            {/* Explain Problem */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Explain Problem *
              </label>
              <textarea
                value={formData.explainProblem}
                onChange={(e) => setFormData({ ...formData, explainProblem: e.target.value })}
                required
                rows={4}
                placeholder="Detailed explanation of the problem..."
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            {/* Problem Type */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Problem Type *
              </label>
              <select
                value={formData.problemType}
                onChange={(e) => setFormData({ ...formData, problemType: e.target.value as ProblemType })}
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500"
              >
                <option value="Data" className="bg-gray-800">Data</option>
                <option value="Frontend" className="bg-gray-800">Frontend</option>
                <option value="Backend" className="bg-gray-800">Backend</option>
                <option value="Filter" className="bg-gray-800">Filter</option>
                <option value="API" className="bg-gray-800">API</option>
                <option value="Other" className="bg-gray-800">Other</option>
              </select>
            </div>

            {/* Problem Valid */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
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
                  <span className="text-white">Yes</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    checked={formData.problemValid === false}
                    onChange={() => setFormData({ ...formData, problemValid: false })}
                    className="mr-2"
                  />
                  <span className="text-white">No</span>
                </label>
              </div>
            </div>

            {/* Informed To */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Inform To *
              </label>
              <input
                type="text"
                value={formData.informedTo}
                onChange={(e) => setFormData({ ...formData, informedTo: e.target.value })}
                required
                placeholder="e.g., Frontend Team, Backend Team"
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            {/* Inform Date */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Inform Date *
              </label>
              <input
                type="date"
                value={formData.informDate}
                onChange={(e) => setFormData({ ...formData, informDate: e.target.value })}
                required
                className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500"
              />
            </div>

            {/* Repeated Problem */}
            <div>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={formData.repeatedProblem}
                  onChange={(e) => setFormData({ ...formData, repeatedProblem: e.target.checked })}
                  className="mr-2"
                />
                <span className="text-white">Repeated Problem</span>
              </label>
            </div>

            {/* Visibility */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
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
                  <span className="text-white">Overall</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    checked={formData.visibility === 'Separate'}
                    onChange={() => setFormData({ ...formData, visibility: 'Separate' })}
                    className="mr-2"
                  />
                  <span className="text-white">Separate</span>
                </label>
              </div>
            </div>

            {/* Submit Button */}
            <div className="flex justify-end gap-3 pt-4">
              <Button
                type="button"
                variant="secondary"
                onClick={() => navigate(`/project/${currentProject.id}`)}
              >
                Cancel
              </Button>
              <Button type="submit">
                Submit Issue
              </Button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
};

