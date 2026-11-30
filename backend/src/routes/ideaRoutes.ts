import { Router } from 'express';
import {
  createIdea,
  deleteIdea,
  getAllIdeas,
} from '../controllers/ideaController.js';

const router = Router();

router.get('/', getAllIdeas);
router.post('/', createIdea);
router.delete('/:id', deleteIdea);

export default router;
