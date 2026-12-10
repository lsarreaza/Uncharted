
export function requireAuth(req, res, next) {
    if (!req.isAuthenticated()) {
        return res.status(401).json({
            message: 'Authentication required'
        });
    }

    req.userId = req.user.id;
    next();
}
