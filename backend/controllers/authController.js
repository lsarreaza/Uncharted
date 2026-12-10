
// Redirect after successful GitHub login
export function githubCallback(req, res) {
    res.redirect(process.env.FRONTEND_URL || '/');
}

// GET: Retrieve the authenticated user
export function getCurrentUser(req, res) {
    if (!req.isAuthenticated()) {
        return res.status(401).json({
            message: 'Authentication required'
        });
    }

    res.status(200).json(req.user);
}

// POST: Log out the current user
export function logout(req, res) {
    req.logout((error) => {
        if (error) {
            return res.status(500).json({
                message: 'Failed to log out'
            });
        }

        req.session.destroy((error) => {
            if (error) {
                return res.status(500).json({
                    message: 'Failed to destroy session'
                });
            }

            res.clearCookie('connect.sid');

            res.status(200).json({
                message: 'Logged out successfully'
            });
        });
    });
}
