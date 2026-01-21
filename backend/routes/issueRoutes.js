import express from 'express';
import {
  getIssues,
  getIssuesByProject,
  getIssue,
  createIssue,
  updateIssue,
  deleteIssue,
  getDashboardStats
} from '../controllers/issueController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

// All routes require authentication
router.use(protect);

router
  .route('/')
  .get(getIssues)
  .post(authorize('Admin', 'Tester'), createIssue); // Only Admin and Tester can create

router.get('/stats/dashboard', getDashboardStats);
router.get('/project/:projectId', getIssuesByProject);

router
  .route('/:id')
  .get(getIssue)
  .put(updateIssue) // All authenticated users can update (with restrictions in controller)
  .delete(deleteIssue);

export default router;
