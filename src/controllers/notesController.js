import { Note } from '../models/note.js';

export const getAllNotesController = async (req, res) => {
  const notes = await Note.find();
  res.status(200).json({
    message: 'Retrieved all notes',
    data: notes,
  });
};

export const getNoteByIdController = async (req, res) => {
  const { noteId } = req.params;
  const note = await Note.findById(noteId);
  if (!note) {
    return res.status(404).json({
      message: `Note with ID: ${noteId} not found`,
    });
  }
  res.status(200).json({
    message: `Retrieved note with ID: ${noteId}`,
    data: note,
  });
};
