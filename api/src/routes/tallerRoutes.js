import express from 'express';
import { getAll, getById } from '../controllers/tallerControllers.js';

const router = express.Router();

// GET /api/talleres
router.get('/', getAll);

// GET /api/talleres/:id
router.get('/:id', getById);

export default router;
