
import { useState, useEffect } from 'react';

import Navbar from './components/Navbar.jsx';
import Explore from './pages/Explore.jsx';
import MyDestinations from './pages/MyDestinations.jsx';

import './App.css';

function App() {
    const [currentPage, setCurrentPage] = useState('explore');
    const [user, setUser] = useState(null);
    const [loadingUser, setLoadingUser] = useState(true);
    const [loggingOut, setLoggingOut] = useState(false);
    const [authError, setAuthError] = useState('');

    // Retrieve the currently authenticated user
    useEffect(() => {
        async function fetchUser() {
            try {
                const response = await fetch('/api/auth/me');

                if (response.status === 401) {
                    setUser(null);
                    return;
                }

                if (!response.ok) {
                    throw new Error('Failed to retrieve user');
                }

                const data = await response.json();
                setUser(data);

            } catch (error) {
                setAuthError(error.message);
            } finally {
                setLoadingUser(false);
            }
        }

        fetchUser();
    }, []);

    // Log out the current user
    async function handleLogout() {
        setLoggingOut(true);
        setAuthError('');

        try {
            const response = await fetch('/api/auth/logout', {
                method: 'POST'
            });

            if (!response.ok) {
                throw new Error('Failed to log out');
            }

            setUser(null);
            setCurrentPage('explore');

        } catch (error) {
            setAuthError(error.message);
        } finally {
            setLoggingOut(false);
        }
    }

    return (
        <>

            <Navbar
                currentPage={currentPage}
                setCurrentPage={setCurrentPage}
                user={user}
                loadingUser={loadingUser}
                loggingOut={loggingOut}
                onLogout={handleLogout}
            />

            <main>
                {authError && (
                    <p className="error-message auth-error" role="alert">
                        {authError}
                    </p>
                )}

                {currentPage === 'explore' && (
                    <Explore user={user} />
                )}

                {currentPage === 'destinations' && loadingUser && (
                    <section className="page-content">
                        <p role="status">Checking authentication...</p>
                    </section>
                )}

                {currentPage === 'destinations' && !loadingUser && user && (
                    <MyDestinations />
                )}

                {currentPage === 'destinations' && !loadingUser && !user && (
                    <section className="page-content">
                        <h2>My Destinations</h2>

                        <p>
                            Please sign in with GitHub to view and manage
                            your personal travel bucket list.
                        </p>

                        <a
                            className="primary-button sign-in-link"
                            href="/api/auth/github"
                        >
                            Sign in with GitHub
                        </a>
                    </section>
                )}
            </main>

            <footer>
                <p>Uncharted | The world is yours to discover.</p>
            </footer>
        </>
    );
}

export default App;
