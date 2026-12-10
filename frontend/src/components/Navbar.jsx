
function Navbar({ currentPage, setCurrentPage }) {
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
        </header>
    );
}

export default Navbar;
