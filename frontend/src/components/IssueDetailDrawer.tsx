import { useState } from 'react';
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { TestEntry, SolvingStatus } from '../types';
import { useApp } from '../context/AppContext';
import { StatusBadge } from './StatusBadge';
import { Button } from './Button';

interface IssueDetailDrawerProps {
  issue: TestEntry | null;
  isOpen: boolean;
  onClose: () => void;
}

export const IssueDetailDrawer: React.FC<IssueDetailDrawerProps> = ({ issue, isOpen, onClose }) => {
  const { user, updateIssue, issues } = useApp();
  const [updateText, setUpdateText] = useState('');
  
  // Get the latest issue data from context
  const currentIssue = issue ? issues.find(i => (i.id || i._id) === (issue.id || issue._id)) || issue : null;
  const [status, setStatus] = useState<SolvingStatus>(currentIssue?.solvingStatus || 'Open');

  // Update status when issue changes
  React.useEffect(() => {
    if (currentIssue) {
      setStatus(currentIssue.solvingStatus);
    }
  }, [currentIssue]);

  if (!currentIssue) return null;

  // Admin and Developer can edit issues
  // Tester can edit their own issues
  const canEdit = user?.role === 'Admin' || user?.role === 'Developer' || 
                  (user?.role === 'Tester' && currentIssue.createdBy === user?.id);

  const handleUpdate = async () => {
    if (updateText.trim() && currentIssue) {
      try {
        await updateIssue(currentIssue.id || currentIssue._id, {
          projectHolderUpdate: updateText,
          solvingStatus: status,
        });
        setUpdateText('');
        alert('Issue updated successfully!');
      } catch (error: any) {
        alert('Failed to update issue: ' + error.message);
      }
    }
  };

  const handleStatusChange = async (newStatus: SolvingStatus) => {
    setStatus(newStatus);
    if (canEdit && currentIssue) {
      try {
        await updateIssue(currentIssue.id || currentIssue._id, { solvingStatus: newStatus });
      } catch (error: any) {
        alert('Failed to update status: ' + error.message);
      }
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full sm:max-w-2xl bg-white shadow-2xl z-50 overflow-y-auto"
          >
            <div className="p-4 sm:p-6">
              {/* Header */}
              <div className="flex justify-between items-start mb-6 pb-4 border-b border-gray-200">
                <div className="flex-1">
                  <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3">{currentIssue.problemName}</h2>
                  <StatusBadge status={currentIssue.solvingStatus} />
                </div>
                <button
                  onClick={onClose}
                  className="text-gray-400 hover:text-gray-600 text-3xl font-bold ml-4 flex-shrink-0 w-8 h-8 flex items-center justify-center"
                  aria-label="Close"
                >
                  ×
                </button>
              </div>

              {/* Issue Details */}
              <div className="space-y-4 mb-6">
                <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                  <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Test Date</h3>
                  <p className="text-base font-medium text-gray-900">{new Date(currentIssue.testDate).toLocaleDateString()}</p>
                </div>

                <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                  <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Module</h3>
                  <p className="text-base font-medium text-gray-900">{currentIssue.moduleName}</p>
                </div>

                <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                  <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Problem Type</h3>
                  <p className="text-base font-medium text-gray-900">{currentIssue.problemType}</p>
                </div>

                <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                  <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Problem Description</h3>
                  <p className="text-base text-gray-900 mt-2 leading-relaxed">{currentIssue.explainProblem}</p>
                </div>

                <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                  <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Problem Valid</h3>
                  <p className={`text-base font-semibold ${currentIssue.problemValid ? 'text-green-600' : 'text-red-600'}`}>
                    {currentIssue.problemValid ? 'Yes' : 'No'}
                  </p>
                </div>

                <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                  <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Informed To</h3>
                  <p className="text-base font-medium text-gray-900 mb-1">{currentIssue.informedTo}</p>
                  <p className="text-sm text-gray-600 mt-2">
                    Date: {new Date(currentIssue.informDate).toLocaleDateString()}
                  </p>
                </div>

                <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                  <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Visibility</h3>
                  <p className="text-base font-medium text-gray-900">{currentIssue.visibility}</p>
                </div>

                {currentIssue.repeatedProblem && (
                  <div className="bg-amber-50 rounded-lg p-4 border-2 border-amber-300">
                    <p className="text-amber-800 font-semibold flex items-center gap-2">
                      <span>⚠️</span>
                      <span>Repeated Problem</span>
                    </p>
                  </div>
                )}

                {currentIssue.closeDate && (
                  <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                    <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Closed Date</h3>
                    <p className="text-base font-medium text-gray-900">{new Date(currentIssue.closeDate).toLocaleDateString()}</p>
                  </div>
                )}
              </div>

              {/* Project Holder Update Section */}
              {canEdit && (
                <div className="space-y-4 mb-6 pt-4 border-t border-gray-200">
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                      Update Status
                    </label>
                    <select
                      value={status}
                      onChange={(e) => handleStatusChange(e.target.value as SolvingStatus)}
                      className="w-full bg-white border border-gray-300 rounded-lg px-4 py-2.5 text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent text-base"
                    >
                      <option value="Open">Open</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Resolved">Resolved</option>
                      <option value="Closed">Closed</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                      Project Holder Update
                    </label>
                    <textarea
                      value={updateText}
                      onChange={(e) => setUpdateText(e.target.value)}
                      placeholder="Add your update here..."
                      rows={4}
                      className="w-full bg-white border border-gray-300 rounded-lg px-4 py-2.5 text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-blue focus:border-transparent text-base resize-none"
                    />
                  </div>

                  {currentIssue.projectHolderUpdate && (
                    <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                      <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Previous Update</h3>
                      <p className="text-base text-gray-900 leading-relaxed">{currentIssue.projectHolderUpdate}</p>
                    </div>
                  )}

                  <Button onClick={handleUpdate} disabled={!updateText.trim()} className="w-full sm:w-auto">
                    Save Update
                  </Button>
                </div>
              )}

              {/* Display existing update if not editing */}
              {!canEdit && currentIssue.projectHolderUpdate && (
                <div className="bg-blue-50 rounded-lg p-4 mb-6 border border-blue-200">
                  <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Project Holder Update</h3>
                  <p className="text-base text-gray-900 leading-relaxed">{currentIssue.projectHolderUpdate}</p>
                </div>
              )}

              {/* Timeline */}
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-4">Timeline</h3>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-3 h-3 rounded-full bg-blue-500 mt-1.5 flex-shrink-0" />
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-gray-900">Issue Created</p>
                      <p className="text-xs text-gray-600 mt-1">{new Date(currentIssue.testDate).toLocaleString()}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-3 h-3 rounded-full bg-amber-500 mt-1.5 flex-shrink-0" />
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-gray-900">Informed To: {currentIssue.informedTo}</p>
                      <p className="text-xs text-gray-600 mt-1">{new Date(currentIssue.informDate).toLocaleString()}</p>
                    </div>
                  </div>
                  {currentIssue.closeDate && (
                    <div className="flex items-start gap-3">
                      <div className="w-3 h-3 rounded-full bg-green-500 mt-1.5 flex-shrink-0" />
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-gray-900">Issue Closed</p>
                        <p className="text-xs text-gray-600 mt-1">{new Date(currentIssue.closeDate).toLocaleString()}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

