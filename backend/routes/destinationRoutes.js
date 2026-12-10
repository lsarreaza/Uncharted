
import express from 'express';
import { requireAuth } from '../middleware/authMiddleware.js';


import {
    getAllDestinations,
    addDestination,
    editDestination,
    removeDestination
} from '../controllers/destinationController.js';

const router = express.Router();



// Applies the authentication middleware to all routes
router.use(requireAuth);

// Destination CRUD routes
router.get('/', getAllDestinations);
router.post('/', addDestination);
router.put('/:id', editDestination);
router.delete('/:id', removeDestination);

export default router;
