import { mongoose, Schema } from 'mongoose';
import { noteTypes } from '../constants/notes.js';

const noteSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    content: {
      type: String,
      required: false,
      default: '',
    },
    tags: {
      type: noteTypes,
      required: false,
      default: 'Todo',
    },
  },
  {
    timestamps: true,
  },
);

export const NoteCollection = mongoose.model('Note', noteSchema);
