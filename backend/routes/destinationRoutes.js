
import express from 'express';

import {
    getAllDestinations,
    addDestination,
    editDestination,
    removeDestination
} from '../controllers/destinationController.js';

const router = express.Router();

// Require an authenticated user
router.use((req, res, next) => {
    if (!req.session?.userId) {
        return res.status(401).json({
            message: 'Authentication required'
        });
    }

    req.userId = req.session.userId;
    next();
});

// Destination CRUD routes
router.get('/', getAllDestinations);
router.post('/', addDestination);
router.put('/:id', editDestination);
router.delete('/:id', removeDestination);

export default router;
