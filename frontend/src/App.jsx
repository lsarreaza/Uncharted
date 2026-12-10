
import { useState } from 'react';

import Navbar from './components/Navbar.jsx';
import Explore from './pages/Explore.jsx';
import MyDestinations from './pages/MyDestinations.jsx';

import './App.css';

function App() {
    const [currentPage, setCurrentPage] = useState('explore');

    return (
        <>
            <Navbar
                currentPage={currentPage}
                setCurrentPage={setCurrentPage}
            />

            <main>
                {currentPage === 'explore' && <Explore />}

                {currentPage === 'destinations' && <MyDestinations />}
            </main>

            <footer>
                <p>Uncharted | The world is yours to discover.</p>
            </footer>
        </>
    );
}

export default App;
