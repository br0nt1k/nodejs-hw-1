import { Router } from 'express';
import {
  getAllNotesController,
  getNoteByIdController,
} from '../controllers/notesController.js';

const notesRouter = Router();

notesRouter.get('/', getAllNotesController);

notesRouter.get('/:noteId', getNoteByIdController);

export default notesRouter;
