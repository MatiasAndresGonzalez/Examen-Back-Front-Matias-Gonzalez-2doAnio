import express from 'express';
import { getAll, getById } from '../controllers/libroControllers.js';

const router = express.Router();

// GET /api/libros
router.get('/', getAll);

// GET /api/libros/:id
router.get('/:id', getById);

export default router;
