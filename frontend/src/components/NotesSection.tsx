import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from './Button';
import { notesAPI } from '../services/api';
import type { Note } from '../types';

interface NotesSectionProps {
  projectId: string;
  userRole: 'Admin' | 'Tester' | 'Developer';
  currentUserId: string;
}

export const NotesSection: React.FC<NotesSectionProps> = ({ projectId, userRole, currentUserId }) => {
  const [notes, setNotes] = useState<Note[]>([]);
  const [newNote, setNewNote] = useState('');
  const [editingNoteId, setEditingNoteId] = useState<string | null>(null);
  const [editContent, setEditContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchNotes();
  }, [projectId]);

  const fetchNotes = async () => {
    try {
      setLoading(true);
      const response = await notesAPI.getByProject(projectId);
      const notesData = response.data || [];
      // Normalize IDs
      const normalizedNotes = notesData.map((note: any) => ({
        ...note,
        id: note.id || note._id,
        userId: typeof note.userId === 'object' ? note.userId._id || note.userId.id : note.userId,
        user: typeof note.userId === 'object' ? { name: note.userId.name, email: note.userId.email } : undefined
      }));
      setNotes(normalizedNotes);
    } catch (err: any) {
      setError(err.message || 'Failed to load notes');
    } finally {
      setLoading(false);
    }
  };

  const handleAddNote = async () => {
    if (!newNote.trim()) return;

    try {
      const response = await notesAPI.create({ projectId, content: newNote });
      const note = response.data;
      const normalizedNote = {
        ...note,
        id: note.id || note._id,
        userId: typeof note.userId === 'object' ? note.userId._id || note.userId.id : note.userId,
        user: typeof note.userId === 'object' ? { name: note.userId.name, email: note.userId.email } : undefined
      };
      setNotes([normalizedNote, ...notes]);
      setNewNote('');
      setError('');
    } catch (err: any) {
      setError(err.message || 'Failed to add note');
    }
  };

  const handleUpdateNote = async (noteId: string) => {
    if (!editContent.trim()) return;

    try {
      const response = await notesAPI.update(noteId, editContent);
      const updatedNote = response.data;
      const normalizedNote = {
        ...updatedNote,
        id: updatedNote.id || updatedNote._id,
        userId: typeof updatedNote.userId === 'object' ? updatedNote.userId._id || updatedNote.userId.id : updatedNote.userId,
        user: typeof updatedNote.userId === 'object' ? { name: updatedNote.userId.name, email: updatedNote.userId.email } : undefined
      };
      setNotes(notes.map(note => note.id === noteId ? normalizedNote : note));
      setEditingNoteId(null);
      setEditContent('');
      setError('');
    } catch (err: any) {
      setError(err.message || 'Failed to update note');
    }
  };

  const handleDeleteNote = async (noteId: string) => {
    if (!window.confirm('Are you sure you want to delete this note?')) return;

    try {
      await notesAPI.delete(noteId);
      setNotes(notes.filter(note => note.id !== noteId));
      setError('');
    } catch (err: any) {
      setError(err.message || 'Failed to delete note');
    }
  };

  const startEditing = (note: Note) => {
    setEditingNoteId(note.id);
    setEditContent(note.content);
  };

  const cancelEditing = () => {
    setEditingNoteId(null);
    setEditContent('');
  };

  return (
    <div className="hrms-card mt-6">
      <div className="mb-4">
        <h3 className="text-xl font-bold text-gray-900 mb-2">
          📝 My Notes {userRole === 'Admin' && '(All Users)'}
        </h3>
        <p className="text-sm text-gray-600">
          {userRole === 'Admin' 
            ? 'Viewing all notes from all users' 
            : 'Private notes - only you can see these'}
        </p>
      </div>

      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
          {error}
        </div>
      )}

      {/* Add New Note */}
      <div className="mb-6">
        <textarea
          value={newNote}
          onChange={(e) => setNewNote(e.target.value)}
          placeholder="Write a new note..."
          className="hrms-input w-full mb-3"
          rows={3}
        />
        <Button onClick={handleAddNote} disabled={!newNote.trim()}>
          Add Note
        </Button>
      </div>

      {/* Notes List */}
      {loading ? (
        <div className="text-center py-8 text-gray-500">Loading notes...</div>
      ) : notes.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          No notes yet. Add your first note above!
        </div>
      ) : (
        <div className="space-y-3">
          <AnimatePresence>
            {notes.map((note, index) => (
              <motion.div
                key={note.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ delay: index * 0.05 }}
                className="bg-gray-50 rounded-lg p-4 border border-gray-200"
              >
                {editingNoteId === note.id ? (
                  // Edit Mode
                  <div>
                    <textarea
                      value={editContent}
                      onChange={(e) => setEditContent(e.target.value)}
                      className="hrms-input w-full mb-3"
                      rows={3}
                    />
                    <div className="flex gap-2">
                      <Button onClick={() => handleUpdateNote(note.id)} variant="primary">
                        Save
                      </Button>
                      <Button onClick={cancelEditing} variant="secondary">
                        Cancel
                      </Button>
                    </div>
                  </div>
                ) : (
                  // View Mode
                  <div>
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex-1">
                        <p className="text-gray-900 whitespace-pre-wrap">{note.content}</p>
                      </div>
                      <div className="flex gap-2 ml-4">
                        {(userRole === 'Admin' || note.userId === currentUserId) && (
                          <>
                            <button
                              onClick={() => startEditing(note)}
                              className="text-blue-600 hover:text-blue-800 text-sm"
                              title="Edit"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                              </svg>
                            </button>
                            <button
                              onClick={() => handleDeleteNote(note.id)}
                              className="text-red-600 hover:text-red-800 text-sm"
                              title="Delete"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                              </svg>
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                    <div className="flex justify-between items-center mt-2 pt-2 border-t border-gray-200">
                      <div className="text-xs text-gray-500">
                        {userRole === 'Admin' && note.user && (
                          <span className="font-medium text-primary-blue mr-2">
                            👤 {note.user.name} ({note.user.email})
                          </span>
                        )}
                        <span>{new Date(note.createdAt).toLocaleString()}</span>
                        {note.updatedAt !== note.createdAt && (
                          <span className="ml-2">(edited)</span>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
};
