import { Schema, model } from 'mongoose';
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
    tag: {
      type: String,
      enum: noteTypes,
      required: false,
      default: 'Todo',
    },
  },
  {
    timestamps: true,
    versionKey: false,
  },
);

export const NoteCollection = model('Note', noteSchema);
