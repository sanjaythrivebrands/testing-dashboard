import express from 'express';
import {
  getNotesByProject,
  getNote,
  createNote,
  updateNote,
  deleteNote,
  getAllNotes
} from '../controllers/noteController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

// All routes require authentication
router.use(protect);

// Admin only route
router.get('/', authorize('Admin'), getAllNotes);

// Public routes (with role-based filtering)
router.get('/project/:projectId', getNotesByProject);
router.post('/', createNote);

router
  .route('/:id')
  .get(getNote)
  .put(updateNote)
  .delete(deleteNote);

export default router;
