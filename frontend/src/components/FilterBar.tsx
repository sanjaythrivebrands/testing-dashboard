import React from 'react';
import type { ProblemType, SolvingStatus } from '../types';

interface FilterBarProps {
  modules: string[];
  selectedModule: string;
  selectedProblemType: ProblemType | 'All';
  selectedStatus: SolvingStatus | 'All';
  onModuleChange: (module: string) => void;
  onProblemTypeChange: (type: ProblemType | 'All') => void;
  onStatusChange: (status: SolvingStatus | 'All') => void;
}

const problemTypes: ProblemType[] = ['Data', 'Frontend', 'Backend', 'Filter', 'API', 'Other'];
const statuses: SolvingStatus[] = ['Open', 'In Progress', 'Resolved', 'Closed'];

export const FilterBar: React.FC<FilterBarProps> = ({
  modules,
  selectedModule,
  selectedProblemType,
  selectedStatus,
  onModuleChange,
  onProblemTypeChange,
  onStatusChange,
}) => {
  return (
    <div className="hrms-card mb-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {/* Module Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Module</label>
          <select
            value={selectedModule}
            onChange={(e) => onModuleChange(e.target.value)}
            className="hrms-input w-full"
          >
            <option value="All">All Modules</option>
            {modules.map((module) => (
              <option key={module} value={module}>
                {module}
              </option>
            ))}
          </select>
        </div>

        {/* Problem Type Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Problem Type</label>
          <select
            value={selectedProblemType}
            onChange={(e) => onProblemTypeChange(e.target.value as ProblemType | 'All')}
            className="hrms-input w-full"
          >
            <option value="All">All Types</option>
            {problemTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        {/* Status Filter */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Status</label>
          <select
            value={selectedStatus}
            onChange={(e) => onStatusChange(e.target.value as SolvingStatus | 'All')}
            className="hrms-input w-full"
          >
            <option value="All">All Statuses</option>
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  );
};

