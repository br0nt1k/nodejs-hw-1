import createHttpError from 'http-errors';
import { NoteCollection } from '../models/note.js';

export const getAllNotes = async (req, res) => {
  const notes = await NoteCollection.find();
  res.status(200).json({
    message: 'Retrieved all notes',
    data: notes,
  });
};

export const getNoteById = async (req, res, next) => {
  const { noteId } = req.params;
  const note = await NoteCollection.findById(noteId);
  if (!note) {
    next(createHttpError(404, 'Note not found'));
    return;
  }
  res.status(200).json({
    message: `Retrieved note with ID: ${noteId}`,
    data: note,
  });
};
