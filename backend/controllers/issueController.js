import Issue from '../models/Issue.js';
import Project from '../models/Project.js';

// @desc    Get all issues (based on role)
// @route   GET /api/issues
// @access  Private
export const getIssues = async (req, res) => {
  try {
    let query = {};

    // Role-based filtering
    if (req.user.role === 'Admin') {
      // Admin sees all issues
      query = {};
    } else if (req.user.role === 'Developer') {
      // Developer sees only issues assigned to their email
      query.informedTo = req.user.email.toLowerCase();
    } else if (req.user.role === 'Tester') {
      // Tester sees only issues they created
      query.createdBy = req.user.id;
    }

    // If projectId is provided in query params, filter by project
    if (req.query.projectId) {
      query.projectId = req.query.projectId;
    }

    const issues = await Issue.find(query)
      .populate('projectId', 'projectName')
      .populate('createdBy', 'name email')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: issues.length,
      data: issues
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get issues for a specific project
// @route   GET /api/issues/project/:projectId
// @access  Private
export const getIssuesByProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.projectId);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }

    let query = { projectId: req.params.projectId };

    // Role-based filtering
    if (req.user.role === 'Developer') {
      // Developer sees only issues assigned to their email in this project
      query.informedTo = req.user.email.toLowerCase();
    } else if (req.user.role === 'Tester') {
      // Tester sees only their own issues in this project
      query.createdBy = req.user.id;
    }
    // Admin sees all issues in the project

    const issues = await Issue.find(query)
      .populate('createdBy', 'name email')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: issues.length,
      data: issues
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get single issue
// @route   GET /api/issues/:id
// @access  Private
export const getIssue = async (req, res) => {
  try {
    const issue = await Issue.findById(req.params.id)
      .populate('projectId', 'projectName description')
      .populate('createdBy', 'name email');

    if (!issue) {
      return res.status(404).json({
        success: false,
        message: 'Issue not found'
      });
    }

    // Check access based on role
    if (req.user.role === 'Developer') {
      // Developer can only see issues assigned to them
      if (issue.informedTo !== req.user.email.toLowerCase()) {
        return res.status(403).json({
          success: false,
          message: 'Not authorized to access this issue'
        });
      }
    } else if (req.user.role === 'Tester') {
      // Tester can only see their own issues
      if (issue.createdBy._id.toString() !== req.user.id) {
        return res.status(403).json({
          success: false,
          message: 'Not authorized to access this issue'
        });
      }
    }
    // Admin can see all

    res.status(200).json({
      success: true,
      data: issue
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Create new issue
// @route   POST /api/issues
// @access  Private (Admin & Tester only)
export const createIssue = async (req, res) => {
  try {
    // Check if project exists
    const project = await Project.findById(req.body.projectId);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }

    // Add user to req.body
    req.body.createdBy = req.user.id;

    // Normalize email
    if (req.body.informedTo) {
      req.body.informedTo = req.body.informedTo.toLowerCase();
    }

    const issue = await Issue.create(req.body);

    // Populate the response
    const populatedIssue = await Issue.findById(issue._id)
      .populate('projectId', 'projectName')
      .populate('createdBy', 'name email');

    res.status(201).json({
      success: true,
      data: populatedIssue
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Update issue
// @route   PUT /api/issues/:id
// @access  Private
export const updateIssue = async (req, res) => {
  try {
    let issue = await Issue.findById(req.params.id);

    if (!issue) {
      return res.status(404).json({
        success: false,
        message: 'Issue not found'
      });
    }

    // Check authorization based on role
    if (req.user.role === 'Tester') {
      // Tester can only update their own issues
      if (issue.createdBy.toString() !== req.user.id) {
        return res.status(403).json({
          success: false,
          message: 'Not authorized to update this issue'
        });
      }
    } else if (req.user.role === 'Developer') {
      // Developer can only update issues assigned to them
      // And they can only update specific fields (status and projectHolderUpdate)
      if (issue.informedTo !== req.user.email.toLowerCase()) {
        return res.status(403).json({
          success: false,
          message: 'Not authorized to update this issue'
        });
      }
      // Restrict what developers can update
      const allowedFields = ['solvingStatus', 'projectHolderUpdate'];
      req.body = Object.keys(req.body)
        .filter(key => allowedFields.includes(key))
        .reduce((obj, key) => {
          obj[key] = req.body[key];
          return obj;
        }, {});
    }
    // Admin can update anything

    // Normalize email if being updated
    if (req.body.informedTo) {
      req.body.informedTo = req.body.informedTo.toLowerCase();
    }

    issue = await Issue.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    }).populate('projectId', 'projectName')
      .populate('createdBy', 'name email');

    res.status(200).json({
      success: true,
      data: issue
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Delete issue
// @route   DELETE /api/issues/:id
// @access  Private
export const deleteIssue = async (req, res) => {
  try {
    const issue = await Issue.findById(req.params.id);

    if (!issue) {
      return res.status(404).json({
        success: false,
        message: 'Issue not found'
      });
    }

    // Only creator or Admin can delete
    if (issue.createdBy.toString() !== req.user.id && req.user.role !== 'Admin') {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to delete this issue'
      });
    }

    await Issue.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      data: {}
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// @desc    Get dashboard statistics
// @route   GET /api/issues/stats/dashboard
// @access  Private
export const getDashboardStats = async (req, res) => {
  try {
    let issueQuery = {};
    let projectQuery = {};

    // Role-based filtering for statistics
    if (req.user.role === 'Developer') {
      issueQuery.informedTo = req.user.email.toLowerCase();
    } else if (req.user.role === 'Tester') {
      issueQuery.createdBy = req.user.id;
      projectQuery.createdBy = req.user.id;
    }
    // Admin sees all

    const issues = await Issue.find(issueQuery);
    const projects = await Project.find(projectQuery);

    const stats = {
      totalProjects: projects.length,
      totalIssues: issues.length,
      openIssues: issues.filter(i => i.solvingStatus === 'Open').length,
      inProgressIssues: issues.filter(i => i.solvingStatus === 'In Progress').length,
      resolvedIssues: issues.filter(i => i.solvingStatus === 'Resolved').length,
      closedIssues: issues.filter(i => i.solvingStatus === 'Closed').length
    };

    res.status(200).json({
      success: true,
      data: stats
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};
