import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { GlassCard } from '../components/GlassCard';
import { KPICard } from '../components/KPICard';
import { StatusBadge } from '../components/StatusBadge';

export const Dashboard: React.FC = () => {
  const { projects, issues, user, logout } = useApp();
  const navigate = useNavigate();

  // Calculate overall statistics
  const overallStats = {
    totalProjects: projects.length,
    totalIssues: issues.length,
    openIssues: issues.filter(i => i.solvingStatus === 'Open').length,
    inProgressIssues: issues.filter(i => i.solvingStatus === 'In Progress').length,
    resolvedIssues: issues.filter(i => i.solvingStatus === 'Resolved').length,
    closedIssues: issues.filter(i => i.solvingStatus === 'Closed').length,
  };

  // Get recent issues
  const recentIssues = [...issues]
    .sort((a, b) => new Date(b.testDate).getTime() - new Date(a.testDate).getTime())
    .slice(0, 5);

  // Get projects with most issues
  const projectsWithStats = projects.map(project => {
    const projectId = project.id || project._id;
    return {
      ...project,
      id: projectId,
      issueCount: issues.filter(i => i.projectId === projectId).length,
      openCount: issues.filter(i => i.projectId === projectId && i.solvingStatus === 'Open').length,
    };
  }).sort((a, b) => b.issueCount - a.issueCount).slice(0, 5);

  const handleSelectProject = (projectId: string) => {
    const project = projects.find(p => p.id === projectId);
    if (project) {
      navigate(`/project/${projectId}`);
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
              <p className="text-purple-100 text-xs sm:text-sm mb-3">Monitor projects, track issues, and manage testing progress</p>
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
              className="text-white bg-gray-600 px-3 sm:px-4 py-1 rounded font-medium text-sm whitespace-nowrap"
            >
              Dashboard
            </button>
            <button 
              onClick={() => navigate('/projects')}
              className="text-white hover:text-gray-200 font-medium text-sm whitespace-nowrap"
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
        <div className="mb-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-1">Dashboard</h2>
          <p className="text-gray-600 text-sm sm:text-base">Overview of all projects and issues</p>
        </div>

        {/* Overall Statistics */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4 mb-6 sm:mb-8">
          <KPICard label="Total Projects" value={overallStats.totalProjects} color="blue" icon="📁" />
          <KPICard label="Total Issues" value={overallStats.totalIssues} color="blue" icon="📊" />
          <KPICard label="Open" value={overallStats.openIssues} color="red" icon="🔴" />
          <KPICard label="In Progress" value={overallStats.inProgressIssues} color="amber" icon="🟡" />
          <KPICard label="Resolved" value={overallStats.resolvedIssues} color="blue" icon="🔵" />
          <KPICard label="Closed" value={overallStats.closedIssues} color="green" icon="✅" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Top Projects */}
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">Top Projects by Issues</h3>
            <div className="space-y-3">
              {projectsWithStats.map((project, index) => (
                <motion.div
                  key={project.id || project._id || `project-${index}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <GlassCard
                    onClick={() => handleSelectProject(project.id)}
                    hover={true}
                  >
                    <div className="flex justify-between items-center">
                      <div className="flex-1">
                        <h4 className="text-lg font-bold text-gray-900 mb-1">{project.projectName}</h4>
                        <p className="text-gray-600 text-sm mb-2">{project.description}</p>
                        <div className="flex gap-4 text-sm">
                          <span className="text-gray-600">Total: <span className="font-semibold text-gray-900">{project.issueCount}</span></span>
                          <span className="text-status-red">Open: <span className="font-semibold">{project.openCount}</span></span>
                        </div>
                      </div>
                      <div className="text-2xl">→</div>
                    </div>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
            {projects.length === 0 && (
              <p className="text-gray-500 text-center py-8">No projects yet</p>
            )}
          </div>

          {/* Recent Issues */}
          <div>
            <h3 className="text-xl font-bold text-gray-900 mb-4">Recent Issues</h3>
            <div className="space-y-3">
              {recentIssues.map((issue, index) => {
                const issueId = issue.id || issue._id;
                const project = projects.find(p => (p.id || p._id) === issue.projectId);
                return (
                  <motion.div
                    key={issueId || `issue-${index}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <GlassCard
                      onClick={() => {
                        if (project) {
                          navigate(`/project/${project.id}`);
                        }
                      }}
                      hover={true}
                    >
                      <div className="space-y-2">
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <h4 className="text-lg font-bold text-gray-900 mb-1">{issue.problemName}</h4>
                            <p className="text-gray-600 text-sm">{project?.projectName || 'Unknown Project'}</p>
                          </div>
                          <StatusBadge status={issue.solvingStatus} />
                        </div>
                        <div className="flex gap-4 text-xs text-gray-500">
                          <span>{issue.moduleName}</span>
                          <span>{issue.problemType}</span>
                          <span>{new Date(issue.testDate).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </GlassCard>
                  </motion.div>
                );
              })}
            </div>
            {recentIssues.length === 0 && (
              <p className="text-gray-500 text-center py-8">No issues yet</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

