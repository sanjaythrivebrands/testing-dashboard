import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Button } from '../components/Button';
import * as XLSX from 'xlsx';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';

export const Reports: React.FC = () => {
  const { projects, issues, user, logout } = useApp();
  const navigate = useNavigate();
  const [selectedProject, setSelectedProject] = useState<string>('all');
  const [exportFormat, setExportFormat] = useState<'excel' | 'csv' | 'pdf'>('excel');

  const getProjectIssues = () => {
    if (selectedProject === 'all') {
      return issues;
    }
    return issues.filter(issue => issue.projectId === selectedProject);
  };

  const exportToExcel = () => {
    const projectIssues = getProjectIssues();
    const project = selectedProject !== 'all' ? projects.find(p => p.id === selectedProject) : null;
    
    // Prepare data
    const data = projectIssues.map(issue => ({
      'Test Date': new Date(issue.testDate).toLocaleDateString(),
      'Module': issue.moduleName,
      'Problem Name': issue.problemName,
      'Problem Description': issue.explainProblem,
      'Problem Type': issue.problemType,
      'Status': issue.solvingStatus,
      'Problem Valid': issue.problemValid ? 'Yes' : 'No',
      'Informed To': issue.informedTo,
      'Inform Date': new Date(issue.informDate).toLocaleDateString(),
      'Repeated Problem': issue.repeatedProblem ? 'Yes' : 'No',
      'Visibility': issue.visibility,
      'Project Holder Update': issue.projectHolderUpdate,
      'Close Date': issue.closeDate ? new Date(issue.closeDate).toLocaleDateString() : '',
    }));

    // Create workbook
    const ws = XLSX.utils.json_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Issues');
    
    // Generate filename
    const filename = project 
      ? `${project.projectName}_Issues_${new Date().toISOString().split('T')[0]}.xlsx`
      : `All_Projects_Issues_${new Date().toISOString().split('T')[0]}.xlsx`;
    
    XLSX.writeFile(wb, filename);
  };

  const exportToCSV = () => {
    const projectIssues = getProjectIssues();
    const project = selectedProject !== 'all' ? projects.find(p => p.id === selectedProject) : null;
    
    // Prepare data
    const data = projectIssues.map(issue => ({
      'Test Date': new Date(issue.testDate).toLocaleDateString(),
      'Module': issue.moduleName,
      'Problem Name': issue.problemName,
      'Problem Description': issue.explainProblem,
      'Problem Type': issue.problemType,
      'Status': issue.solvingStatus,
      'Problem Valid': issue.problemValid ? 'Yes' : 'No',
      'Informed To': issue.informedTo,
      'Inform Date': new Date(issue.informDate).toLocaleDateString(),
      'Repeated Problem': issue.repeatedProblem ? 'Yes' : 'No',
      'Visibility': issue.visibility,
      'Project Holder Update': issue.projectHolderUpdate,
      'Close Date': issue.closeDate ? new Date(issue.closeDate).toLocaleDateString() : '',
    }));

    // Convert to CSV
    const ws = XLSX.utils.json_to_sheet(data);
    const csv = XLSX.utils.sheet_to_csv(ws);
    
    // Create blob and download
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const filename = project 
      ? `${project.projectName}_Issues_${new Date().toISOString().split('T')[0]}.csv`
      : `All_Projects_Issues_${new Date().toISOString().split('T')[0]}.csv`;
    
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    link.click();
  };

  const exportToPDF = () => {
    const projectIssues = getProjectIssues();
    const project = selectedProject !== 'all' ? projects.find(p => p.id === selectedProject) : null;
    
    const doc = new jsPDF();
    
    // Add title
    doc.setFontSize(18);
    doc.text(project ? `${project.projectName} - Issues Report` : 'All Projects - Issues Report', 14, 20);
    doc.setFontSize(12);
    doc.text(`Generated on: ${new Date().toLocaleDateString()}`, 14, 30);
    doc.text(`Total Issues: ${projectIssues.length}`, 14, 36);
    
    // Prepare table data
    const tableData = projectIssues.map(issue => [
      new Date(issue.testDate).toLocaleDateString(),
      issue.moduleName,
      issue.problemName,
      issue.problemType,
      issue.solvingStatus,
      issue.repeatedProblem ? 'Yes' : 'No',
    ]);

    // Add table
    autoTable(doc, {
      startY: 42,
      head: [['Test Date', 'Module', 'Problem Name', 'Type', 'Status', 'Repeated']],
      body: tableData,
      styles: { fontSize: 8 },
      headStyles: { fillColor: [107, 33, 168] },
    });

    // Generate filename
    const filename = project 
      ? `${project.projectName}_Issues_${new Date().toISOString().split('T')[0]}.pdf`
      : `All_Projects_Issues_${new Date().toISOString().split('T')[0]}.pdf`;
    
    doc.save(filename);
  };

  const handleExport = () => {
    if (exportFormat === 'excel') {
      exportToExcel();
    } else if (exportFormat === 'csv') {
      exportToCSV();
    } else if (exportFormat === 'pdf') {
      exportToPDF();
    }
  };

  const projectIssues = getProjectIssues();
  const selectedProjectData = selectedProject !== 'all' ? projects.find(p => p.id === selectedProject) : null;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <div className="hrms-header px-4 sm:px-6 md:px-8 py-4 sm:py-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
            <div className="flex-1">
              <h1 className="text-xl sm:text-2xl font-bold text-white mb-1">Project Testing Portal</h1>
              <p className="text-purple-100 text-xs sm:text-sm mb-3">Generate and download project issue reports</p>
              <div className="flex flex-wrap gap-2 sm:gap-3">
                <span className="hrms-pill bg-purple-700/50 backdrop-blur-sm text-white border border-purple-400/30 text-xs sm:text-sm">Role: {user?.role}</span>
                <span className="hrms-pill bg-purple-700/50 backdrop-blur-sm text-white border border-purple-400/30 text-xs sm:text-sm">{user?.email}</span>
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
              onClick={() => navigate('/')}
              className="text-white hover:text-gray-200 font-medium text-sm whitespace-nowrap"
            >
              Projects
            </button>
            <button 
              onClick={() => navigate('/reports')}
              className="text-white bg-gray-600 px-3 sm:px-4 py-1 rounded font-medium text-sm whitespace-nowrap"
            >
              Reports
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 py-4 sm:py-6 md:py-8">
        {/* Page Header */}
        <div className="mb-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">Reports</h2>
          <p className="text-gray-600 text-sm sm:text-base">Download project-specific test issue reports</p>
        </div>

        {/* Export Options */}
        <div className="hrms-card mb-6">
          <div className="space-y-6">
            {/* Project Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Project
              </label>
              <select
                value={selectedProject}
                onChange={(e) => setSelectedProject(e.target.value)}
                className="hrms-input w-full"
              >
                <option value="all">All Projects</option>
                {projects.map((project) => (
                  <option key={project.id} value={project.id}>
                    {project.projectName}
                  </option>
                ))}
              </select>
            </div>

            {/* Export Format Selection */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Export Format
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <label className="flex items-center p-4 border-2 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors" style={{ borderColor: exportFormat === 'excel' ? '#3b82f6' : '#e5e7eb' }}>
                  <input
                    type="radio"
                    value="excel"
                    checked={exportFormat === 'excel'}
                    onChange={(e) => setExportFormat(e.target.value as 'excel')}
                    className="mr-3"
                  />
                  <div>
                    <div className="font-semibold text-gray-900">Excel (.xlsx)</div>
                    <div className="text-sm text-gray-600">Microsoft Excel format</div>
                  </div>
                </label>
                <label className="flex items-center p-4 border-2 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors" style={{ borderColor: exportFormat === 'csv' ? '#3b82f6' : '#e5e7eb' }}>
                  <input
                    type="radio"
                    value="csv"
                    checked={exportFormat === 'csv'}
                    onChange={(e) => setExportFormat(e.target.value as 'csv')}
                    className="mr-3"
                  />
                  <div>
                    <div className="font-semibold text-gray-900">CSV (.csv)</div>
                    <div className="text-sm text-gray-600">Comma-separated values</div>
                  </div>
                </label>
                <label className="flex items-center p-4 border-2 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors" style={{ borderColor: exportFormat === 'pdf' ? '#3b82f6' : '#e5e7eb' }}>
                  <input
                    type="radio"
                    value="pdf"
                    checked={exportFormat === 'pdf'}
                    onChange={(e) => setExportFormat(e.target.value as 'pdf')}
                    className="mr-3"
                  />
                  <div>
                    <div className="font-semibold text-gray-900">PDF (.pdf)</div>
                    <div className="text-sm text-gray-600">Portable Document Format</div>
                  </div>
                </label>
              </div>
            </div>

            {/* Summary */}
            {selectedProjectData && (
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h3 className="font-semibold text-gray-900 mb-2">Report Summary</h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600">Project:</span>
                    <div className="font-semibold text-gray-900">{selectedProjectData.projectName}</div>
                  </div>
                  <div>
                    <span className="text-gray-600">Total Issues:</span>
                    <div className="font-semibold text-gray-900">{projectIssues.length}</div>
                  </div>
                  <div>
                    <span className="text-gray-600">Open:</span>
                    <div className="font-semibold text-status-red">{projectIssues.filter(i => i.solvingStatus === 'Open').length}</div>
                  </div>
                  <div>
                    <span className="text-gray-600">Closed:</span>
                    <div className="font-semibold text-status-green">{projectIssues.filter(i => i.solvingStatus === 'Closed').length}</div>
                  </div>
                </div>
              </div>
            )}

            {/* Export Button */}
            <div className="flex justify-end">
              <Button onClick={handleExport} disabled={projectIssues.length === 0}>
                {projectIssues.length === 0 ? 'No Issues to Export' : `Download ${exportFormat.toUpperCase()} Report`}
              </Button>
            </div>
          </div>
        </div>

        {/* Issues Preview */}
        {projectIssues.length > 0 && (
          <div className="hrms-card">
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              Preview ({projectIssues.length} {projectIssues.length === 1 ? 'issue' : 'issues'})
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Test Date</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Module</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Problem Name</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {projectIssues.slice(0, 10).map((issue) => (
                    <tr key={issue.id} className="hover:bg-gray-50">
                      <td className="px-4 py-2 text-gray-900">{new Date(issue.testDate).toLocaleDateString()}</td>
                      <td className="px-4 py-2 text-gray-900">{issue.moduleName}</td>
                      <td className="px-4 py-2 text-gray-900">{issue.problemName}</td>
                      <td className="px-4 py-2 text-gray-600">{issue.problemType}</td>
                      <td className="px-4 py-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                          issue.solvingStatus === 'Open' ? 'bg-red-100 text-status-red' :
                          issue.solvingStatus === 'In Progress' ? 'bg-amber-100 text-status-amber' :
                          issue.solvingStatus === 'Resolved' ? 'bg-blue-100 text-status-blue' :
                          'bg-green-100 text-status-green'
                        }`}>
                          {issue.solvingStatus}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {projectIssues.length > 10 && (
                <div className="text-center py-4 text-gray-600 text-sm">
                  Showing first 10 of {projectIssues.length} issues. Full report will be included in export.
                </div>
              )}
            </div>
          </div>
        )}

        {projectIssues.length === 0 && (
          <div className="hrms-card text-center py-12">
            <p className="text-gray-500 text-lg">No issues found for the selected project.</p>
          </div>
        )}
      </div>
    </div>
  );
};

