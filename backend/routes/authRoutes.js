
import express from 'express';
import passport from '../config/passport.js';

import {
    githubCallback,
    getCurrentUser,
    logout
} from '../controllers/authController.js';

const router = express.Router();

// Initiate GitHub login
router.get('/github', passport.authenticate('github'));

// GitHub authorization callback
router.get(
    '/github/callback',
    passport.authenticate('github'),
    githubCallback
);

// Retrieve current user
router.get('/me', getCurrentUser);

// Log out
router.post('/logout', logout);

// Handle authentication errors
router.use((error, req, res, next) => {
    console.error(error.message);

    res.status(500).json({
        message: 'Authentication failed'
    });
});

export default router;
