
function Navbar({
    currentPage,
    setCurrentPage,
    user,
    loadingUser,
    loggingOut,
    onLogout
}) {
    return (
        <header className="navbar">
            <h1 className="brand">Uncharted</h1>

            <nav aria-label="Main navigation">
                <button
                    className={currentPage === 'explore' ? 'active' : ''}
                    aria-current={currentPage === 'explore' ? 'page' : undefined}
                    onClick={() => setCurrentPage('explore')}
                >
                    Explore
                </button>

                <button
                    className={currentPage === 'destinations' ? 'active' : ''}
                    aria-current={currentPage === 'destinations' ? 'page' : undefined}
                    onClick={() => setCurrentPage('destinations')}
                >
                    My Destinations
                </button>
            </nav>

            <div className="auth-section">
                {loadingUser ? (
                    <span role="status">Checking login...</span>
                ) : user ? (
                    <>
                        <div className="user-profile">
                            {user.avatar_url && (
                                <img
                                    className="profile-avatar"
                                    src={user.avatar_url}
                                    alt=""
                                />
                            )}

                            <span>{user.username}</span>
                        </div>

                        <button
                            type="button"
                            className="logout-button"
                            onClick={onLogout}
                            disabled={loggingOut}
                        >
                            {loggingOut ? 'Logging out...' : 'Logout'}
                        </button>
                    </>
                ) : (
                    <a
                        className="auth-link"
                        href="/api/auth/github"
                    >
                        Sign in with GitHub
                    </a>
                )}
            </div>
        </header>
    );
}

export default Navbar;
